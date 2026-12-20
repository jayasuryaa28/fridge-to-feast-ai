export type IngredientCategory =
  | 'veggies'
  | 'staples'
  | 'protein'
  | 'dairy'
  | 'herbs_spices'
  | 'extras';

export interface IngredientDef {
  id: string;
  name: string;
  emoji: string;
  category: IngredientCategory;
  isDefaultStaple?: boolean;
  synonyms: string[];
  popular?: boolean;
}

export type DietType = 'veg' | 'egg' | 'nonveg';

export type RecipeCategory =
  | 'tamil'
  | 'bachelor'
  | 'comfort'
  | 'healthy'
  | 'snacks'
  | 'sides';

export type Difficulty = 'Easy' | 'Medium';

export type RoundMode = 'whole' | 'half' | 'quarter';

export interface SubstituteOption {
  ingredientId: string;
  note: string;
}

export interface RecipeIngredient {
  ingredientId: string;
  amount: number | null;
  unit: string;
  scalable?: boolean;
  dampenAbove4?: boolean;
  roundMode?: RoundMode;
  optional?: boolean;
  note?: string;
  substitutes?: SubstituteOption[];
}

export interface RecipeStep {
  text: string;
  textTa?: string;
  textTanglish?: string;
  timerSeconds?: number;
  timerLabel?: string;
  timerLabelTa?: string;
  timerLabelTanglish?: string;
  tip?: string;
  tipTa?: string;
  tipTanglish?: string;
}

export interface Recipe {
  id: string;
  title: string;
  titleTa?: string;
  titleTanglish?: string;
  subtitle: string;
  subtitleTa?: string;
  subtitleTanglish?: string;
  emoji: string;
  accentBg: string;
  categories: RecipeCategory[];
  diet: DietType;
  prepMinutes: number;
  cookMinutes: number;
  difficulty: Difficulty;
  baseServings: number;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
}

export interface StarterPreset {
  id: string;
  name: string;
  subtitle: string;
  emoji: string;
  ingredientIds: string[];
}

export interface IngredientMatchStatus {
  item: RecipeIngredient;
  name: string;
  emoji: string;
  status: 'fridge' | 'pantry' | 'substitute' | 'missing' | 'optional_have' | 'optional_missing';
  substituteUsed?: {
    id: string;
    name: string;
    note: string;
  };
}

export interface MatchResult {
  recipe: Recipe;
  matchPercent: number;
  coreTotal: number;
  coreMatched: number;
  missingCore: IngredientMatchStatus[];
  substitutedCore: IngredientMatchStatus[];
  fridgeCore: IngredientMatchStatus[];
  pantryCore: IngredientMatchStatus[];
  optionalItems: IngredientMatchStatus[];
  tier: 'ready' | 'one_away' | 'two_away' | 'partial';
  totalMinutes: number;
  sortScore: number;
}

export type ActiveTab = 'fridge' | 'recipes' | 'masalas' | 'saved' | 'pantry';

export type QuickFilter =
  | 'all'
  | 'ready'
  | 'one_away'
  | 'quick15'
  | 'tamil'
  | 'bachelor'
  | 'comfort'
  | 'healthy'
  | 'snacks'
  | 'sides';
