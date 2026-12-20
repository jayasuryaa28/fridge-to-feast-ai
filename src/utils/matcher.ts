import { INGREDIENT_MAP } from '../data/ingredients';
import type { IngredientMatchStatus, MatchResult, Recipe } from '../types/recipe';

export function matchRecipe(
  recipe: Recipe,
  selectedIds: Set<string>,
  pantryIds: Set<string>,
): MatchResult {
  const missingCore: IngredientMatchStatus[] = [];
  const substitutedCore: IngredientMatchStatus[] = [];
  const fridgeCore: IngredientMatchStatus[] = [];
  const pantryCore: IngredientMatchStatus[] = [];
  const optionalItems: IngredientMatchStatus[] = [];

  let coreTotal = 0;
  let coreWeightedMatched = 0;
  let optionalMatchedBonus = 0;

  for (const item of recipe.ingredients) {
    const def = INGREDIENT_MAP[item.ingredientId];
    const name = def?.name ?? item.ingredientId;
    const emoji = def?.emoji ?? '🥘';

    const inFridge = selectedIds.has(item.ingredientId);
    const inPantry = pantryIds.has(item.ingredientId);

    if (item.optional) {
      optionalItems.push({
        item,
        name,
        emoji,
        status: inFridge || inPantry ? 'optional_have' : 'optional_missing',
      });
      if (inFridge) optionalMatchedBonus += 0.02;
      continue;
    }

    // Assumed pantry staples never block a match
    if (inPantry && !inFridge) {
      pantryCore.push({ item, name, emoji, status: 'pantry' });
      continue;
    }

    coreTotal += 1;

    if (inFridge) {
      coreWeightedMatched += 1;
      fridgeCore.push({ item, name, emoji, status: 'fridge' });
      continue;
    }

    // Check substitutions
    const matchedSub = item.substitutes?.find(
      (sub) => selectedIds.has(sub.ingredientId) || pantryIds.has(sub.ingredientId),
    );

    if (matchedSub) {
      const subDef = INGREDIENT_MAP[matchedSub.ingredientId];
      coreWeightedMatched += 0.95;
      substitutedCore.push({
        item,
        name,
        emoji,
        status: 'substitute',
        substituteUsed: {
          id: matchedSub.ingredientId,
          name: subDef?.name ?? matchedSub.ingredientId,
          note: matchedSub.note,
        },
      });
      continue;
    }

    missingCore.push({ item, name, emoji, status: 'missing' });
  }

  const effectiveTotal = Math.max(coreTotal, 1);
  const coreMatched = fridgeCore.length + substitutedCore.length;
  const matchPercent =
    coreTotal === 0 ? 100 : Math.min(100, Math.round((coreWeightedMatched / effectiveTotal) * 100));

  const missingCount = missingCore.length;
  const tier: MatchResult['tier'] =
    missingCount === 0
      ? 'ready'
      : missingCount === 1
        ? 'one_away'
        : missingCount === 2
          ? 'two_away'
          : 'partial';

  const tierWeight =
    tier === 'ready' ? 400 : tier === 'one_away' ? 300 : tier === 'two_away' ? 200 : 100;
  const totalMinutes = recipe.prepMinutes + recipe.cookMinutes;

  // Deterministic ranking: tier -> match% -> garnish bonus -> speed
  const sortScore = tierWeight + matchPercent + Math.min(optionalMatchedBonus, 0.2) - totalMinutes * 0.001;

  return {
    recipe,
    matchPercent,
    coreTotal,
    coreMatched,
    missingCore,
    substitutedCore,
    fridgeCore,
    pantryCore,
    optionalItems,
    tier,
    totalMinutes,
    sortScore,
  };
}

export function matchAllRecipes(
  recipes: Recipe[],
  selectedIds: Set<string>,
  pantryIds: Set<string>,
): MatchResult[] {
  return recipes
    .map((recipe) => matchRecipe(recipe, selectedIds, pantryIds))
    .sort((a, b) => {
      if (b.sortScore !== a.sortScore) return b.sortScore - a.sortScore;
      if (a.totalMinutes !== b.totalMinutes) return a.totalMinutes - b.totalMinutes;
      return a.recipe.title.localeCompare(b.recipe.title);
    });
}
