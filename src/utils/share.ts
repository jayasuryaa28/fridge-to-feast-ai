import type { MatchResult } from '../types/recipe';
import { formatScaledAmount } from './scale';

export function buildRecipeShareUrl(recipeId: string): string {
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#recipe/${recipeId}`;
}

export function buildWhatsAppRecipeText(result: MatchResult, servings: number): string {
  const { recipe, missingCore, totalMinutes } = result;
  const lines: string[] = [
    `${recipe.emoji} *${recipe.title}*`,
    `⏱ ${totalMinutes} min · 🍽 ${servings} serving${servings > 1 ? 's' : ''} · ${recipe.difficulty}`,
    '',
    '*Ingredients:*',
  ];

  for (const item of recipe.ingredients) {
    const qty = formatScaledAmount(
      item.amount,
      item.unit,
      recipe.baseServings,
      servings,
      item.scalable,
      item.roundMode,
      item.dampenAbove4,
    );
    const name =
      [...result.fridgeCore, ...result.pantryCore, ...result.substitutedCore, ...result.missingCore, ...result.optionalItems].find(
        (m) => m.item.ingredientId === item.ingredientId,
      )?.name ?? item.ingredientId;
    lines.push(`• ${name} — ${qty}${item.optional ? ' (optional)' : ''}`);
  }

  if (missingCore.length > 0) {
    lines.push('');
    lines.push(`🛒 *Missing to grab:* ${missingCore.map((m) => m.name).join(', ')}`);
  }

  lines.push('');
  lines.push('*Quick Steps:*');
  recipe.steps.forEach((step, idx) => {
    lines.push(`${idx + 1}. ${step.text}`);
  });

  lines.push('');
  lines.push(`Made with Fridge to Feast → ${buildRecipeShareUrl(recipe.id)}`);

  return lines.join('\n');
}

export function buildMissingItemsWhatsAppText(result: MatchResult): string {
  const items = result.missingCore.map((m) => `• ${m.emoji} ${m.name}`).join('\n');
  return `🛒 Shopping list for *${result.recipe.title}*:\n${items}\n\nOpen recipe: ${buildRecipeShareUrl(result.recipe.id)}`;
}

export function openWhatsApp(text: string): void {
  const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
