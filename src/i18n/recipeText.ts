import type { Recipe } from '../types/recipe';
import type { AppLanguage } from './ui';

export function getRecipeTitle(recipe: Recipe, lang: AppLanguage): string {
  if (lang === 'ta' && recipe.titleTa) return recipe.titleTa;
  if (lang === 'tanglish' && recipe.titleTanglish) return recipe.titleTanglish;
  return recipe.title;
}

export function getRecipeSubtitle(recipe: Recipe, lang: AppLanguage): string {
  if (lang === 'ta' && recipe.subtitleTa) return recipe.subtitleTa;
  if (lang === 'tanglish' && recipe.subtitleTanglish) return recipe.subtitleTanglish;
  return recipe.subtitle;
}
