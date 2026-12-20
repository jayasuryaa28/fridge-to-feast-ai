import type { DietType, MatchResult, Recipe, RecipeCategory, RecipeIngredient } from '../types/recipe';
import { WORLD_FORMATS, WORLD_STARS } from './recipes_world_100k';
import { matchRecipe } from '../utils/matcher';

interface FusionTheme {
  id: string;
  en: string;
  ta: string;
  tl: string;
  tags: string;
  spice: string;
  accent: string;
  cats: RecipeCategory[];
}

// 50 Popular Everyday, Street, Healthy, Fast & Special Cooking Themes
// 50 themes × 40 stars × 50 formats = 100,000 ADDITIONAL unique dishes!
export const FUSION_THEMES: FusionTheme[] = [
  { id: '10min', en: '10-Minute', ta: '10-நிமிட', tl: '10-Min', tags: 'fast quick instant', spice: 'black_pepper', accent: '#E7F3EC', cats: ['bachelor', 'healthy'] },
  { id: 'onepot', en: 'One-Pot', ta: 'ஒன்-பாட்', tl: 'One-Pot', tags: 'easy bachelor single pot', spice: 'garlic', accent: '#FEF3C7', cats: ['bachelor', 'comfort'] },
  { id: 'airfryer', en: 'Crispy Air-Fryer', ta: 'கிரிஸ்பி ஏர்-ஃப்ரையர்', tl: 'Air-Fryer', tags: 'crispy low oil healthy', spice: 'chili_powder', accent: '#FFEDD5', cats: ['healthy', 'snacks'] },
  { id: 'protein', en: 'High-Protein', ta: 'ஹை-புரோட்டீன்', tl: 'High-Protein', tags: 'gym fitness diet protein', spice: 'black_pepper', accent: '#DCFCE7', cats: ['healthy'] },
  { id: 'lowoil', en: 'Zero-Oil Steam', ta: 'எண்ணெய் இல்லா', tl: 'Zero-Oil', tags: 'diet weight loss steam', spice: 'lemon', accent: '#ECFDF5', cats: ['healthy'] },
  { id: 'rainyday', en: 'Rainy-Day Hot', ta: 'மழைக்கால சூடான', tl: 'Rainy-Day', tags: 'cozy evening chai snack', spice: 'ginger', accent: '#EFF6FF', cats: ['comfort', 'snacks'] },
  { id: 'midnight', en: 'Midnight Craving', ta: 'நள்ளிரவு', tl: 'Midnight', tags: 'late night hostel easy', spice: 'butter', accent: '#FEF08A', cats: ['bachelor', 'snacks'] },
  { id: 'tiffinbox', en: 'Lunchbox Special', ta: 'லஞ்ச்பாக்ஸ்', tl: 'Lunchbox', tags: 'office school kids', spice: 'mustard_seeds', accent: '#FEF9C3', cats: ['tamil', 'bachelor'] },
  { id: 'kidsfav', en: 'Kids-Friendly Mild', ta: 'குழந்தைகள் பிடித்த', tl: 'Kids-Special', tags: 'mild cheesy easy', spice: 'butter', accent: '#EFF6FF', cats: ['snacks', 'comfort'] },
  { id: 'cafe', en: 'Café-Style', ta: 'கஃபே ஸ்டைல்', tl: 'Cafe-Style', tags: 'restaurant gourmet', spice: 'oregano', accent: '#F5F5F4', cats: ['snacks', 'comfort'] },
  { id: 'streetcart', en: 'Street-Cart', ta: 'ஸ்ட்ரீட் ஃபுட்', tl: 'Street-Cart', tags: 'roadside spicy tangy', spice: 'chaat_masala', accent: '#FEE2E2', cats: ['snacks', 'bachelor'] },
  { id: 'grandma', en: "Grandma's Classic", ta: 'பாட்டி கைப்பக்குவம்', tl: 'Paatti Style', tags: 'traditional authentic village', spice: 'curry_leaves', accent: '#FEF3C7', cats: ['tamil', 'comfort'] },
  { id: 'temple', en: 'Temple-Style Pure', ta: 'கோவில் ஸ்டைல்', tl: 'Kovil Style', tags: 'sattvic pure no onion', spice: 'asafoetida', accent: '#FEF9C3', cats: ['tamil'] },
  { id: 'wedding', en: 'Wedding Feast', ta: 'கல்யாண விருந்து', tl: 'Kalyanam Style', tags: 'rich festive royal', spice: 'ghee', accent: '#FFEDD5', cats: ['tamil', 'comfort'] },
  { id: 'smoky', en: 'Smoky Tandoor', ta: 'ஸ்மோக்கி தந்தூரி', tl: 'Smoky Tandoor', tags: 'grilled charred smoky', spice: 'garam_masala', accent: '#FEE2E2', cats: ['comfort', 'snacks'] },
  { id: 'buttergarlic', en: 'Butter Garlic', ta: 'பட்டர் கார்லிக்', tl: 'Butter Garlic', tags: 'rich creamy garlic', spice: 'butter', accent: '#FEF08A', cats: ['comfort', 'bachelor'] },
  { id: 'fierychili', en: 'Fiery Chili', ta: 'காரசார சில்லி', tl: 'Fiery Chili', tags: 'extra spicy hot', spice: 'chili_powder', accent: '#FEE2E2', cats: ['snacks', 'bachelor'] },
  { id: 'sweetspicy', en: 'Sweet & Spicy', ta: 'இனிப்பு காரம்', tl: 'Sweet & Spicy', tags: 'tangy glazed', spice: 'sugar', accent: '#FFEDD5', cats: ['snacks', 'comfort'] },
  { id: 'lemonherb', en: 'Lemon Herb', ta: 'லெமன் ஹெர்ப்', tl: 'Lemon Herb', tags: 'zesty fresh light', spice: 'lemon', accent: '#ECFDF5', cats: ['healthy', 'sides'] },
  { id: 'creamycoco', en: 'Creamy Coconut', ta: 'கிரீமி தேங்காய்', tl: 'Creamy Coconut', tags: 'velvety mild rich', spice: 'coconut_milk', accent: '#F5F5F4', cats: ['comfort', 'tamil'] },
  { id: 'pepperfresh', en: 'Cracked Pepper', ta: 'மிளகு ஸ்பெஷல்', tl: 'Cracked Pepper', tags: 'black pepper warm', spice: 'black_pepper', accent: '#F5F5F4', cats: ['tamil', 'healthy'] },
  { id: 'gingergarlic', en: 'Ginger Garlic', ta: 'இஞ்சி பூண்டு', tl: 'Inji Poondu', tags: 'aromatic healthy', spice: 'ginger', accent: '#FEF3C7', cats: ['comfort', 'healthy'] },
  { id: 'sesametoast', en: 'Toasted Sesame', ta: 'வறுத்த எள்', tl: 'Toasted Sesame', tags: 'nutty asian crunch', spice: 'sesame_seeds', accent: '#FEF9C3', cats: ['healthy', 'snacks'] },
  { id: 'peanutcrunch', en: 'Peanut Crunch', ta: 'வேர்க்கடலை கிரஞ்ச்', tl: 'Peanut Crunch', tags: 'crunchy nutty', spice: 'peanuts', accent: '#FFEDD5', cats: ['snacks', 'tamil'] },
  { id: 'cashewrich', en: 'Royal Cashew', ta: 'முந்திரி ஸ்பெஷல்', tl: 'Royal Cashew', tags: 'creamy rich festive', spice: 'cashew', accent: '#FEF3C7', cats: ['comfort'] },
  { id: 'cheesymelt', en: 'Extra Cheesy', ta: 'எக்ஸ்ட்ரா சீஸி', tl: 'Extra Cheesy', tags: 'cheese melt pizza', spice: 'cheese', accent: '#FEF08A', cats: ['snacks', 'bachelor'] },
  { id: 'mintfresh', en: 'Fresh Mint', ta: 'புதினா ஃப்ரெஷ்', tl: 'Pudina Fresh', tags: 'cooling green herb', spice: 'mint', accent: '#DCFCE7', cats: ['healthy', 'sides'] },
  { id: 'corianderherb', en: 'Green Coriander', ta: 'கொத்தமல்லி மணம்', tl: 'Kothamalli Fresh', tags: 'fresh cilantro green', spice: 'coriander', accent: '#DCFCE7', cats: ['healthy', 'tamil'] },
  { id: 'tamarindtang', en: 'Tangy Tamarind', ta: 'புளிப்பு சுவை', tl: 'Tangy Puli', tags: 'sour tangy south', spice: 'tamarind', accent: '#FFEDD5', cats: ['tamil', 'sides'] },
  { id: 'fennelfragrant', en: 'Fennel Aromatic', ta: 'சோம்பு வாசனை', tl: 'Sombu Aromatic', tags: 'madurai chettinad aroma', spice: 'fennel_seeds', accent: '#FEF3C7', cats: ['tamil', 'comfort'] },
  { id: 'cumintoast', en: 'Roasted Cumin', ta: 'வறுத்த சீரகம்', tl: 'Jeera Roasted', tags: 'jeera warm earthy', spice: 'cumin_seeds', accent: '#FEF9C3', cats: ['comfort', 'healthy'] },
  { id: 'cardamomgold', en: 'Golden Cardamom', ta: 'ஏலக்காய் மணம்', tl: 'Elakkai Gold', tags: 'sweet royal aromatic', spice: 'cardamom', accent: '#FEF3C7', cats: ['comfort'] },
  { id: 'curdtang', en: 'Creamy Curd', ta: 'தயிர் கிரேவி', tl: 'Thayir Creamy', tags: 'yogurt cooling soft', spice: 'curd', accent: '#EFF6FF', cats: ['healthy', 'comfort'] },
  { id: 'gheeroast', en: 'Golden Ghee Roast', ta: 'நெய் ரோஸ்ட்', tl: 'Ghee Roast', tags: 'rich aromatic hotel', spice: 'ghee', accent: '#FEF08A', cats: ['tamil', 'comfort'] },
  { id: 'soyumami', en: 'Savory Soy Umami', ta: 'சோயா உமாமி', tl: 'Soy Umami', tags: 'asian dark savory', spice: 'soy_sauce', accent: '#FFEDD5', cats: ['bachelor', 'snacks'] },
  { id: 'tangyketchup', en: 'Tangy Tomato Glaze', ta: 'டொமேட்டோ கிளேஸ்', tl: 'Tomato Glaze', tags: 'sweet tangy kids', spice: 'ketchup', accent: '#FEE2E2', cats: ['snacks', 'bachelor'] },
  { id: 'chaatzing', en: 'Zesty Chaat Zing', ta: 'சாட் ஜிங்', tl: 'Chaat Zing', tags: 'street tangy spice', spice: 'chaat_masala', accent: '#ECFDF5', cats: ['snacks', 'healthy'] },
  { id: 'podicrunch', en: 'Gunpowder Podi', ta: 'இட்லி பொடி ஸ்பெஷல்', tl: 'Gunpowder Podi', tags: 'tamil spicy dry', spice: 'idli_podi', accent: '#FEE2E2', cats: ['tamil', 'bachelor'] },
  { id: 'sambartwist', en: 'Sambar Spice Twist', ta: 'சாம்பார் ட்விஸ்ட்', tl: 'Sambar Twist', tags: 'tamil homestyle', spice: 'sambar_powder', accent: '#FFEDD5', cats: ['tamil', 'comfort'] },
  { id: 'rasamkick', en: 'Pepper Rasam Kick', ta: 'ரசம் ஸ்பெஷல்', tl: 'Rasam Kick', tags: 'healing soup warm', spice: 'rasam_powder', accent: '#FEF3C7', cats: ['tamil', 'healthy'] },
  { id: 'jaggerysweet', en: 'Jaggery Caramel', ta: 'வெல்லம் இனிப்பு', tl: 'Vellam Sweet', tags: 'natural sweet healthy', spice: 'jaggery', accent: '#FEF3C7', cats: ['snacks', 'healthy'] },
  { id: 'keto', en: 'Low-Carb Keto', ta: 'லோ-கார்ப் கீட்டோ', tl: 'Keto Low-Carb', tags: 'diet fitness healthy', spice: 'butter', accent: '#DCFCE7', cats: ['healthy'] },
  { id: 'diabetic', en: 'Balanced Light', ta: 'சமச்சீர் ஆரோக்கிய', tl: 'Light Balanced', tags: 'diabetic friendly mild', spice: 'turmeric', accent: '#ECFDF5', cats: ['healthy'] },
  { id: 'sunday', en: 'Sunday Special', ta: 'சண்டே ஸ்பெஷல்', tl: 'Sunday Special', tags: 'weekend feast family', spice: 'biryani_masala', accent: '#FEE2E2', cats: ['comfort', 'tamil'] },
  { id: 'breakfast', en: 'Morning Tiffin', ta: 'காலை டிபன்', tl: 'Morning Tiffin', tags: 'breakfast quick', spice: 'mustard_seeds', accent: '#FEF9C3', cats: ['tamil', 'snacks'] },
  { id: 'dinner', en: 'Light Dinner', ta: 'இரவு எளிய உணவு', tl: 'Light Dinner', tags: 'night easy digest', spice: 'cumin_seeds', accent: '#EFF6FF', cats: ['healthy', 'bachelor'] },
  { id: 'party', en: 'Party Starter', ta: 'பார்ட்டி ஸ்டார்ட்டர்', tl: 'Party Starter', tags: 'crispy finger food', spice: 'chili_powder', accent: '#FEE2E2', cats: ['snacks'] },
  { id: 'travel', en: 'Travel-Friendly Dry', ta: 'பயண உணவு', tl: 'Travel Friendly', tags: 'dry lunchbox stays fresh', spice: 'garlic', accent: '#FEF3C7', cats: ['tamil', 'bachelor'] },
  { id: 'budget', en: 'Budget Bachelor', ta: 'பட்ஜெட் பேச்சிலர்', tl: 'Budget Bachelor', tags: 'cheap student hostel', spice: 'onion', accent: '#E7F3EC', cats: ['bachelor'] },
  { id: 'masterchef', en: 'Chef Signature', ta: 'ஷெஃப் ஸ்பெஷல்', tl: 'Chef Special', tags: 'gourmet restaurant', spice: 'garam_masala', accent: '#FFEDD5', cats: ['comfort'] },
];

export const FUSION_RECIPE_COUNT =
  FUSION_THEMES.length * WORLD_STARS.length * WORLD_FORMATS.length;

export function buildFusionRecipe(ti: number, si: number, fi: number): Recipe {
  const th = FUSION_THEMES[ti];
  const s = WORLD_STARS[si];
  const f = WORLD_FORMATS[fi];

  const seen = new Set<string>();
  const ingredients: RecipeIngredient[] = [
    {
      ingredientId: s.ing,
      amount: s.amount,
      unit: s.unit,
      scalable: true,
      roundMode: s.unit === 'g' ? 'whole' : 'half',
    },
  ];
  seen.add(s.ing);

  for (const id of [th.spice, ...f.extra]) {
    if (!seen.has(id)) {
      seen.add(id);
      ingredients.push({
        ingredientId: id,
        amount: id === 'salt' ? null : 1,
        unit: id === 'salt' ? 'to taste' : id === 'oil' || id === 'butter' || id === 'ghee' ? 'tbsp' : id === 'water' || id === 'rice' ? 'cup' : 'tsp',
        scalable: id !== 'salt',
        roundMode: 'half',
      });
    }
  }
  for (const id of f.opt) {
    if (!seen.has(id)) {
      seen.add(id);
      ingredients.push({
        ingredientId: id,
        amount: null,
        unit: 'garnish',
        scalable: false,
        optional: true,
      });
    }
  }

  return {
    id: `f100k-${ti}-${si}-${fi}`,
    title: `${th.en} ${s.en} ${f.en}`,
    titleTa: `${th.ta} ${s.ta} ${f.ta}`,
    titleTanglish: `${th.tl} ${s.tl} ${f.tl}`,
    subtitle: `${th.en} · Easy step-by-step dish`,
    subtitleTa: `${th.ta} · எளிய செய்முறை உணவு`,
    subtitleTanglish: `${th.tl} · Romba easy ah seyyalam`,
    emoji: s.emoji,
    accentBg: th.accent,
    categories: Array.from(new Set([...th.cats, ...f.cats])),
    diet: s.diet,
    prepMinutes: f.prep,
    cookMinutes: f.cook,
    difficulty: f.cook > 16 ? 'Medium' : 'Easy',
    baseServings: 2,
    ingredients,
    steps: [
      {
        text: `Wash and cut ${s.en.toLowerCase()} into bite-sized pieces. Keep your spices ready beside the stove.`,
        textTa: `${s.ta} நன்றாக கழுவி சிறிய துண்டுகளாக நறுக்கி, மசாலாப் பொருட்களை அருகில் தயாராக வைக்கவும்.`,
        textTanglish: `${s.tl} nalla kazhuvi chinna piece ah cut panni, masala items pakkathula ready ah vainga.`,
      },
      {
        text: 'Warm oil or butter in a pan on medium heat. Sauté aromatics until they smell delicious.',
        textTa: 'வாணலியில் எண்ணெய் அல்லது வெண்ணெய் சூடாக்கி, வெங்காயம் மற்றும் நறுமணப் பொருட்களை நல்ல மணம் வரும் வரை வதக்கவும்.',
        textTanglish: 'Pan la ennai illa butter soodu panni, vengayam & aromatics nalla vaasanai vara varai vadhakkunga.',
        timerSeconds: 90,
        timerLabel: 'Sauté aromatics',
        timerLabelTa: 'வதக்கவும்',
        timerLabelTanglish: 'Vadhakkunga',
      },
      {
        text: `Add ${s.en.toLowerCase()} and seasoning. Cook gently until soft, tasty, and well coated.`,
        textTa: `${s.ta} மற்றும் மசாலாப் பொருட்களை சேர்த்து, நன்கு வெந்து சுவையாக வரும் வரை சமைக்கவும்.`,
        textTanglish: `${s.tl} & masala serthu, nalla vendhu taste ah varura varai cook pannunga.`,
        timerSeconds: f.timerSec,
        timerLabel: f.timerEn,
        timerLabelTa: f.timerTa,
        timerLabelTanglish: f.timerTl,
      },
      {
        text: 'Taste once, adjust salt or spice if needed, and serve hot with a smile!',
        textTa: 'உப்பு மற்றும் காரம் சரியாக உள்ளதா என சுவை பார்த்து, சூடாகப் பரிமாறவும்!',
        textTanglish: 'Uppu & kaaram correct ah irukka nu taste paathu, sooda serve pannunga!',
      },
    ],
  };
}

export function getFusionRecipeById(id: string): Recipe | null {
  if (!id.startsWith('f100k-')) return null;
  const parts = id.split('-');
  if (parts.length !== 4) return null;
  const ti = Number(parts[1]);
  const si = Number(parts[2]);
  const fi = Number(parts[3]);
  if (
    Number.isInteger(ti) && Number.isInteger(si) && Number.isInteger(fi) &&
    ti >= 0 && ti < FUSION_THEMES.length &&
    si >= 0 && si < WORLD_STARS.length &&
    fi >= 0 && fi < WORLD_FORMATS.length
  ) {
    return buildFusionRecipe(ti, si, fi);
  }
  return null;
}

export function queryFusionRecipes(
  selectedIds: Set<string>,
  pantryIds: Set<string>,
  searchQuery: string,
  dietFilter: 'all' | DietType,
  limit = 60,
): MatchResult[] {
  const q = searchQuery.trim().toLowerCase();
  const hasFridge = selectedIds.size > 0;

  if (!q && !hasFridge) {
    const sample: MatchResult[] = [];
    for (let i = 0; i < Math.min(limit, 30); i++) {
      const ti = (i * 3) % FUSION_THEMES.length;
      const si = (i * 7) % WORLD_STARS.length;
      const fi = (i * 5) % WORLD_FORMATS.length;
      if (dietFilter !== 'all' && WORLD_STARS[si].diet !== dietFilter) continue;
      sample.push(matchRecipe(buildFusionRecipe(ti, si, fi), selectedIds, pantryIds));
    }
    return sample;
  }

  const hits: MatchResult[] = [];
  const words = q ? q.split(/\s+/) : [];

  for (let ti = 0; ti < FUSION_THEMES.length && hits.length < limit; ti++) {
    const th = FUSION_THEMES[ti];
    for (let si = 0; si < WORLD_STARS.length && hits.length < limit; si++) {
      const s = WORLD_STARS[si];
      if (dietFilter !== 'all' && s.diet !== dietFilter) continue;
      if (hasFridge && !q && !selectedIds.has(s.ing)) continue;
      for (let fi = 0; fi < WORLD_FORMATS.length && hits.length < limit; fi++) {
        const f = WORLD_FORMATS[fi];
        if (q) {
          const hay = `${th.en} ${s.en} ${f.en} ${th.ta} ${s.ta} ${f.ta} ${th.tl} ${s.tl} ${f.tl} ${th.tags}`.toLowerCase();
          if (!words.every((w) => hay.includes(w))) continue;
        }
        hits.push(matchRecipe(buildFusionRecipe(ti, si, fi), selectedIds, pantryIds));
      }
    }
  }
  return hits.sort((a, b) => b.sortScore - a.sortScore);
}
