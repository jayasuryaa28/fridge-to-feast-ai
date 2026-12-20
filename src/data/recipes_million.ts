import type { DietType, MatchResult, Recipe, RecipeIngredient } from '../types/recipe';
import { WORLD_FORMATS, WORLD_STARS } from './recipes_world_100k';
import { matchRecipe } from '../utils/matcher';
import { buildClearSteps } from '../utils/stepBuilder';

interface RegionDef {
  id: string;
  en: string;
  ta: string;
  tl: string;
  tags: string;
  spice: string;
  accent: string;
}

interface TechDef {
  id: string;
  en: string;
  ta: string;
  tl: string;
  spice: string;
}

// 40 Major Regional Cuisines: South Indian, North Indian, Bengali, Chinese, Japanese, American, European & more
const REGIONS: RegionDef[] = [
  // South Indian (8)
  { id: 'tamilnadu', en: 'Tamil Nadu', ta: 'தமிழ்நாடு', tl: 'Tamil Nadu', tags: 'south indian tamil', spice: 'curry_leaves', accent: '#FEF3C7' },
  { id: 'chettinad', en: 'Chettinad', ta: 'செட்டிநாடு', tl: 'Chettinad', tags: 'south indian tamil spicy', spice: 'fennel_seeds', accent: '#FEE2E2' },
  { id: 'madurai', en: 'Madurai', ta: 'மதுரை', tl: 'Madurai', tags: 'south indian tamil', spice: 'black_pepper', accent: '#FFEDD5' },
  { id: 'kongu', en: 'Kongu Nadu', ta: 'கொங்கு நாடு', tl: 'Kongu Nadu', tags: 'south indian tamil', spice: 'coconut', accent: '#FEF9C3' },
  { id: 'kerala', en: 'Kerala', ta: 'கேரளா', tl: 'Kerala', tags: 'south indian malabar', spice: 'coconut_milk', accent: '#ECFDF5' },
  { id: 'andhra', en: 'Andhra', ta: 'ஆந்திரா', tl: 'Andhra', tags: 'south indian spicy', spice: 'dried_red_chili', accent: '#FEE2E2' },
  { id: 'hyderabadi', en: 'Hyderabadi', ta: 'ஹைதராபாதி', tl: 'Hyderabadi', tags: 'south indian royal', spice: 'biryani_masala', accent: '#FEF3C7' },
  { id: 'karnataka', en: 'Karnataka', ta: 'கர்நாடகா', tl: 'Karnataka', tags: 'south indian udupi', spice: 'mustard_seeds', accent: '#FEF9C3' },
  // North, East & West Indian (14)
  { id: 'punjabi', en: 'Punjabi', ta: 'பஞ்சாபி', tl: 'Punjabi', tags: 'north indian', spice: 'garam_masala', accent: '#FFEDD5' },
  { id: 'delhi', en: 'Delhi Street', ta: 'டெல்லி ஸ்ட்ரீட்', tl: 'Delhi', tags: 'north indian street', spice: 'chaat_masala', accent: '#FEF08A' },
  { id: 'rajasthani', en: 'Rajasthani', ta: 'ராஜஸ்தானி', tl: 'Rajasthani', tags: 'north indian royal', spice: 'cumin_powder', accent: '#FEE2E2' },
  { id: 'gujarati', en: 'Gujarati', ta: 'குஜராத்தி', tl: 'Gujarati', tags: 'west indian mild', spice: 'sugar', accent: '#FEF9C3' },
  { id: 'maharashtrian', en: 'Maharashtrian', ta: 'மகாராஷ்டிரா', tl: 'Maharashtrian', tags: 'west indian mumbai', spice: 'peanuts', accent: '#FFEDD5' },
  { id: 'goan', en: 'Goan Coastal', ta: 'கோவா', tl: 'Goan', tags: 'west indian coastal', spice: 'tamarind', accent: '#FEE2E2' },
  { id: 'kashmiri', en: 'Kashmiri', ta: 'காஷ்மீரி', tl: 'Kashmiri', tags: 'north indian royal', spice: 'cardamom', accent: '#EFF6FF' },
  { id: 'lucknowi', en: 'Lucknowi Awadhi', ta: 'லக்னோ', tl: 'Lucknowi', tags: 'north indian mughlai', spice: 'ghee', accent: '#FEF3C7' },
  { id: 'mughlai', en: 'Mughlai', ta: 'முகலாய்', tl: 'Mughlai', tags: 'north indian royal', spice: 'cashew', accent: '#FEF9C3' },
  { id: 'bengali', en: 'Bengali', ta: 'பெங்காலி', tl: 'Bengali', tags: 'bengal east indian kolkata', spice: 'mustard_seeds', accent: '#FEF3C7' },
  { id: 'kolkata', en: 'Kolkata Street', ta: 'கொல்கத்தா', tl: 'Kolkata', tags: 'bengal east indian street', spice: 'garam_masala', accent: '#FFEDD5' },
  { id: 'odia', en: 'Odia', ta: 'ஒடியா', tl: 'Odia', tags: 'east indian', spice: 'cumin_seeds', accent: '#ECFDF5' },
  { id: 'assamese', en: 'Assamese', ta: 'அஸ்ஸாமி', tl: 'Assamese', tags: 'northeast indian', spice: 'ginger', accent: '#DCFCE7' },
  { id: 'bihari', en: 'Bihari', ta: 'பீகாரி', tl: 'Bihari', tags: 'north east indian', spice: 'garlic', accent: '#FEF9C3' },
  // Chinese & Japanese & East Asian (9)
  { id: 'chinese', en: 'Chinese', ta: 'சைனீஸ்', tl: 'Chinese', tags: 'chinese asian', spice: 'soy_sauce', accent: '#FEE2E2' },
  { id: 'sichuan', en: 'Sichuan', ta: 'சிசுவான்', tl: 'Sichuan', tags: 'chinese spicy asian', spice: 'chili_powder', accent: '#FEE2E2' },
  { id: 'cantonese', en: 'Cantonese', ta: 'கான்டோனீஸ்', tl: 'Cantonese', tags: 'chinese asian', spice: 'ginger', accent: '#FEF3C7' },
  { id: 'hunan', en: 'Hunan', ta: 'ஹூனான்', tl: 'Hunan', tags: 'chinese spicy asian', spice: 'garlic', accent: '#FFEDD5' },
  { id: 'japanese', en: 'Japanese', ta: 'ஜப்பானீஸ்', tl: 'Japanese', tags: 'japanese asian', spice: 'soy_sauce', accent: '#EFF6FF' },
  { id: 'tokyo', en: 'Tokyo Diner', ta: 'டோக்கியோ', tl: 'Tokyo', tags: 'japanese asian', spice: 'sesame_seeds', accent: '#EFF6FF' },
  { id: 'kyoto', en: 'Kyoto Home', ta: 'கியோட்டோ', tl: 'Kyoto', tags: 'japanese asian', spice: 'ginger', accent: '#ECFDF5' },
  { id: 'korean', en: 'Korean', ta: 'கொரியன்', tl: 'Korean', tags: 'korean asian spicy', spice: 'garlic', accent: '#FEE2E2' },
  { id: 'thai', en: 'Thai', ta: 'தாய்', tl: 'Thai', tags: 'thai asian', spice: 'coconut_milk', accent: '#DCFCE7' },
  // European & American (9)
  { id: 'italian', en: 'Italian', ta: 'இத்தாலியன்', tl: 'Italian', tags: 'european italian', spice: 'oregano', accent: '#DCFCE7' },
  { id: 'french', en: 'French', ta: 'பிரெஞ்சு', tl: 'French', tags: 'european french', spice: 'butter', accent: '#EFF6FF' },
  { id: 'spanish', en: 'Spanish', ta: 'ஸ்பானிஷ்', tl: 'Spanish', tags: 'european spanish', spice: 'garlic', accent: '#FEE2E2' },
  { id: 'greek', en: 'Greek', ta: 'கிரீக்', tl: 'Greek', tags: 'european mediterranean', spice: 'lemon', accent: '#EFF6FF' },
  { id: 'american', en: 'American', ta: 'அமெரிக்கன்', tl: 'American', tags: 'american usa', spice: 'butter', accent: '#FEF08A' },
  { id: 'texas', en: 'Texan Diner', ta: 'டெக்சாஸ்', tl: 'Texas', tags: 'american bbq usa', spice: 'chili_powder', accent: '#FFEDD5' },
  { id: 'california', en: 'Californian', ta: 'கலிபோர்னியா', tl: 'Californian', tags: 'american healthy usa', spice: 'lemon', accent: '#ECFDF5' },
  { id: 'mexican', en: 'Mexican', ta: 'மெக்சிகன்', tl: 'Mexican', tags: 'mexican american', spice: 'cumin_powder', accent: '#FEF08A' },
  { id: 'vietnamese', en: 'Vietnamese', ta: 'வியட்நாம்', tl: 'Vietnamese', tags: 'asian vietnamese', spice: 'mint', accent: '#DCFCE7' },
];

// 20 Cooking Techniques
const TECHS: TechDef[] = [
  { id: 'homestyle', en: 'Homestyle', ta: 'வீட்டுமுறை', tl: 'Veetu Murai', spice: 'turmeric' },
  { id: 'slowsimmer', en: 'Slow-Simmered', ta: 'மெதுவாக வேகவைத்த', tl: 'Slow-Simmered', spice: 'garlic' },
  { id: 'crispsear', en: 'Crisp Pan-Seared', ta: 'மொறுமொறு வறுவல்', tl: 'Crisp Pan-Seared', spice: 'black_pepper' },
  { id: 'woktoss', en: 'Wok-Tossed', ta: 'வோக் டாஸ்', tl: 'Wok-Tossed', spice: 'soy_sauce' },
  { id: 'butterglaze', en: 'Butter-Glazed', ta: 'பட்டர் கிளேஸ்', tl: 'Butter-Glazed', spice: 'butter' },
  { id: 'smokyroast', en: 'Smoky Roasted', ta: 'ஸ்மோக்கி ரோஸ்ட்', tl: 'Smoky Roasted', spice: 'chili_powder' },
  { id: 'steamlight', en: 'Light Steamed', ta: 'ஆவியில் வெந்த', tl: 'Steam-Light', spice: 'lemon' },
  { id: 'streetcart', en: 'Street-Cart', ta: 'ஸ்ட்ரீட் ஸ்டைல்', tl: 'Street-Cart', spice: 'chaat_masala' },
  { id: 'festive', en: 'Royal Festive', ta: 'விருந்து ஸ்பெஷல்', tl: 'Royal Festive', spice: 'ghee' },
  { id: 'onepot', en: 'One-Pot', ta: 'ஒன்-பாட்', tl: 'One-Pot', spice: 'onion' },
  { id: 'express15', en: '15-Min Express', ta: '15-நிமிட', tl: '15-Min Express', spice: 'black_pepper' },
  { id: 'chefspecial', en: 'Chef Special', ta: 'ஷெஃப் ஸ்பெஷல்', tl: 'Chef Special', spice: 'garam_masala' },
  { id: 'highprotein', en: 'High-Protein', ta: 'ஹை-புரோட்டீன்', tl: 'High-Protein', spice: 'black_pepper' },
  { id: 'airfryer', en: 'Air-Fryer Crisp', ta: 'ஏர்-ஃப்ரையர்', tl: 'Air-Fryer Crisp', spice: 'oregano' },
  { id: 'garlicgold', en: 'Golden Garlic', ta: 'கோல்டன் பூண்டு', tl: 'Golden Garlic', spice: 'garlic' },
  { id: 'pepperspiced', en: 'Pepper-Spiced', ta: 'மிளகு கார', tl: 'Pepper-Spiced', spice: 'black_pepper' },
  { id: 'cococreamy', en: 'Creamy Coconut', ta: 'தேங்காய் கிரீமி', tl: 'Creamy Coconut', spice: 'coconut_milk' },
  { id: 'tangyspiced', en: 'Tangy Spiced', ta: 'புளிப்பு கார', tl: 'Tangy Spiced', spice: 'tamarind' },
  { id: 'herbtossed', en: 'Fresh Herb', ta: 'மூலிகை மணம்', tl: 'Fresh Herb', spice: 'coriander' },
  { id: 'mildfamily', en: 'Mild Family', ta: 'மிதமான சுவை', tl: 'Mild Family', spice: 'cumin_seeds' },
];

const STARS_25 = WORLD_STARS.slice(0, 25);
const FORMATS_40 = WORLD_FORMATS.slice(0, 40);

// 40 regions × 20 techniques × 25 stars × 40 formats = 800,000 UNIQUE recipes!
// Combined total with 210,558 = 1,010,558 (1 MILLION+!)
export const MILLION_EXTRA_COUNT =
  REGIONS.length * TECHS.length * STARS_25.length * FORMATS_40.length;

export function buildMillionRecipe(ri: number, ti: number, si: number, fi: number): Recipe {
  const r = REGIONS[ri];
  const th = TECHS[ti];
  const s = STARS_25[si];
  const f = FORMATS_40[fi];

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
  for (const id of [r.spice, th.spice, ...f.extra]) {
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
    id: `m1m-${ri}-${ti}-${si}-${fi}`,
    title: `${r.en} ${th.en} ${s.en} ${f.en}`,
    titleTa: `${r.ta} ${th.ta} ${s.ta} ${f.ta}`,
    titleTanglish: `${r.tl} ${th.tl} ${s.tl} ${f.tl}`,
    subtitle: `${r.en} · ${th.en} step-by-step recipe`,
    subtitleTa: `${r.ta} · ${th.ta} எளிய செய்முறை`,
    subtitleTanglish: `${r.tl} · ${th.tl} clear step-by-step`,
    emoji: s.emoji,
    accentBg: r.accent,
    categories: Array.from(new Set([...f.cats])),
    diet: s.diet,
    prepMinutes: f.prep,
    cookMinutes: f.cook,
    difficulty: f.cook > 16 ? 'Medium' : 'Easy',
    baseServings: 2,
    ingredients,
    steps: buildClearSteps({
      styleEn: `${r.en} ${th.en}`,
      styleTa: `${r.ta} ${th.ta}`,
      styleTl: `${r.tl} ${th.tl}`,
      starEn: s.en,
      starTa: s.ta,
      starTl: s.tl,
      spiceEn: r.spice,
      formatId: f.id,
      formatEn: f.en,
      formatTa: f.ta,
      formatTl: f.tl,
      mainTimerSec: f.timerSec,
      mainTimerEn: f.timerEn,
      mainTimerTa: f.timerTa,
      mainTimerTl: f.timerTl,
      isNonVeg: s.diet === 'nonveg',
      isEgg: s.diet === 'egg',
    }),
  };
}

export function getMillionRecipeById(id: string): Recipe | null {
  if (!id.startsWith('m1m-')) return null;
  const parts = id.split('-');
  if (parts.length !== 5) return null;
  const ri = Number(parts[1]);
  const ti = Number(parts[2]);
  const si = Number(parts[3]);
  const fi = Number(parts[4]);
  if (
    Number.isInteger(ri) && Number.isInteger(ti) && Number.isInteger(si) && Number.isInteger(fi) &&
    ri >= 0 && ri < REGIONS.length &&
    ti >= 0 && ti < TECHS.length &&
    si >= 0 && si < STARS_25.length &&
    fi >= 0 && fi < FORMATS_40.length
  ) {
    return buildMillionRecipe(ri, ti, si, fi);
  }
  return null;
}

export function queryMillionRecipes(
  selectedIds: Set<string>,
  pantryIds: Set<string>,
  searchQuery: string,
  dietFilter: 'all' | DietType,
  limit = 45,
): MatchResult[] {
  const q = searchQuery.trim().toLowerCase();
  if (!q && selectedIds.size === 0) return [];

  const words = q ? q.split(/\s+/) : [];
  const hits: MatchResult[] = [];

  for (let ri = 0; ri < REGIONS.length && hits.length < limit; ri++) {
    const r = REGIONS[ri];
    if (q && words.some((w) => r.tags.includes(w) || r.en.toLowerCase().includes(w) || r.ta.includes(w)) === false && words.length === 1) {
      // Allow single-word search to match star or format too
    }
    for (let ti = 0; ti < TECHS.length && hits.length < limit; ti += q ? 1 : 3) {
      const th = TECHS[ti];
      for (let si = 0; si < STARS_25.length && hits.length < limit; si++) {
        const s = STARS_25[si];
        if (dietFilter !== 'all' && s.diet !== dietFilter) continue;
        if (selectedIds.size > 0 && !q && !selectedIds.has(s.ing)) continue;
        for (let fi = 0; fi < FORMATS_40.length && hits.length < limit; fi++) {
          const f = FORMATS_40[fi];
          if (q) {
            const hay = `${r.en} ${r.tags} ${th.en} ${s.en} ${f.en} ${r.ta} ${th.ta} ${s.ta} ${f.ta} ${r.tl} ${th.tl} ${s.tl} ${f.tl}`.toLowerCase();
            if (!words.every((w) => hay.includes(w))) continue;
          }
          hits.push(matchRecipe(buildMillionRecipe(ri, ti, si, fi), selectedIds, pantryIds));
          if (!q && hits.length >= limit) break;
        }
      }
    }
  }
  return hits.sort((a, b) => b.sortScore - a.sortScore);
}
