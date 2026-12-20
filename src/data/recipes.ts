import { COMFORT_AND_HEALTHY_RECIPES } from './recipes_comfort_healthy';
import { EXPANDED_RECIPES } from './recipes_expanded';
import { SNACKS_AND_SIDES_RECIPES } from './recipes_snacks_sides';
import { TAMIL_AND_BACHELOR_RECIPES } from './recipes_tamil_bachelor';
import type { Recipe } from '../types/recipe';

export const RECIPES: Recipe[] = [
  ...TAMIL_AND_BACHELOR_RECIPES,
  ...COMFORT_AND_HEALTHY_RECIPES,
  ...SNACKS_AND_SIDES_RECIPES,
  ...EXPANDED_RECIPES,
];

export const RECIPE_MAP: Record<string, Recipe> = Object.fromEntries(
  RECIPES.map((recipe) => [recipe.id, recipe]),
);
