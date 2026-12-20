import type { StarterPreset } from '../types/recipe';

export const STARTER_PRESETS: StarterPreset[] = [
  {
    id: 'hostel',
    name: 'Hostel Basics',
    subtitle: 'Onion, tomato, bread, egg, noodles',
    emoji: '🎒',
    ingredientIds: ['onion', 'tomato', 'green_chili', 'bread', 'egg', 'noodles', 'butter', 'rice'],
  },
  {
    id: 'tamil_morning',
    name: 'Tamil Morning',
    subtitle: 'Rice, lemon, curd, rava, curry leaves',
    emoji: '🌅',
    ingredientIds: [
      'rice',
      'lemon',
      'curd',
      'rava',
      'poha',
      'onion',
      'green_chili',
      'curry_leaves',
      'peanuts',
      'coconut',
    ],
  },
  {
    id: 'egg_raid',
    name: '5-Min Egg Raid',
    subtitle: 'Quick protein meals with pantry items',
    emoji: '🥚',
    ingredientIds: ['egg', 'onion', 'tomato', 'garlic', 'green_chili', 'rice', 'coriander', 'bread'],
  },
  {
    id: 'healthy_bowl',
    name: 'Healthy & Fit',
    subtitle: 'Moong dal, oats, paneer, sprouts',
    emoji: '🥗',
    ingredientIds: [
      'moong_dal',
      'sprouts',
      'oats',
      'paneer',
      'cucumber',
      'tomato',
      'onion',
      'lemon',
      'curd',
      'coriander',
    ],
  },
];
