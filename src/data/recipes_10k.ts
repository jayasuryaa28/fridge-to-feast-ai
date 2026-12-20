import type { DietType, Recipe, RecipeCategory, RecipeIngredient } from '../types/recipe';

interface StyleDef {
  id: string;
  en: string;
  ta: string;
  tl: string;
  spice: string;
  cats: RecipeCategory[];
  accentBg: string;
}

interface StarDef {
  id: string;
  ing: string;
  en: string;
  ta: string;
  tl: string;
  emoji: string;
  diet: DietType;
  amount: number;
  unit: string;
}

interface FormatDef {
  id: string;
  en: string;
  ta: string;
  tl: string;
  subEn: string;
  subTa: string;
  subTl: string;
  prep: number;
  cook: number;
  extra: string[];
  opt: string[];
  cats: RecipeCategory[];
  timerSec: number;
  timerLabel: string;
}

const STYLES: StyleDef[] = [
  { id: 'chettinad', en: 'Chettinad', ta: 'செட்டிநாடு', tl: 'Chettinad', spice: 'fennel_seeds', cats: ['tamil', 'comfort'], accentBg: '#FEE2E2' },
  { id: 'madurai', en: 'Madurai', ta: 'மதுரை', tl: 'Madurai', spice: 'black_pepper', cats: ['tamil', 'comfort'], accentBg: '#FFEDD5' },
  { id: 'kongu', en: 'Kongu', ta: 'கொங்கு', tl: 'Kongu', spice: 'coconut', cats: ['tamil', 'healthy'], accentBg: '#FEF3C7' },
  { id: 'thanjavur', en: 'Thanjavur', ta: 'தஞ்சாவூர்', tl: 'Thanjavur', spice: 'mustard_seeds', cats: ['tamil'], accentBg: '#FEF9C3' },
  { id: 'tirunelveli', en: 'Tirunelveli', ta: 'திருநெல்வேலி', tl: 'Tirunelveli', spice: 'tamarind', cats: ['tamil', 'comfort'], accentBg: '#FFEDD5' },
  { id: 'nagercoil', en: 'Nagercoil', ta: 'நாகர்கோவில்', tl: 'Nagercoil', spice: 'coconut', cats: ['tamil'], accentBg: '#ECFDF5' },
  { id: 'chennai', en: 'Chennai Street', ta: 'சென்னை ஸ்ட்ரீட்', tl: 'Chennai Street', spice: 'garlic', cats: ['tamil', 'snacks'], accentBg: '#FEE2E2' },
  { id: 'coimbatore', en: 'Coimbatore', ta: 'கோவை', tl: 'Kovai', spice: 'cumin_seeds', cats: ['tamil', 'healthy'], accentBg: '#FEF3C7' },
  { id: 'trichy', en: 'Trichy', ta: 'திருச்சி', tl: 'Trichy', spice: 'sambar_powder', cats: ['tamil'], accentBg: '#FEF9C3' },
  { id: 'salem', en: 'Salem', ta: 'சேலம்', tl: 'Salem', spice: 'chili_powder', cats: ['tamil', 'bachelor'], accentBg: '#FFEDD5' },
  { id: 'erode', en: 'Erode', ta: 'ஈரோடு', tl: 'Erode', spice: 'turmeric', cats: ['tamil', 'healthy'], accentBg: '#FEF3C7' },
  { id: 'karaikudi', en: 'Karaikudi', ta: 'காரைக்குடி', tl: 'Karaikudi', spice: 'black_pepper', cats: ['tamil', 'comfort'], accentBg: '#FEE2E2' },
  { id: 'kerala', en: 'Kerala', ta: 'கேரளா', tl: 'Kerala', spice: 'coconut_milk', cats: ['comfort', 'tamil'], accentBg: '#ECFDF5' },
  { id: 'malabar', en: 'Malabar', ta: 'மலபார்', tl: 'Malabar', spice: 'fennel_seeds', cats: ['comfort'], accentBg: '#FFEDD5' },
  { id: 'udupi', en: 'Udupi', ta: 'உடுப்பி', tl: 'Udupi', spice: 'asafoetida', cats: ['healthy', 'tamil'], accentBg: '#FEF9C3' },
  { id: 'andhra', en: 'Andhra Spicy', ta: 'ஆந்திரா ஸ்பைசி', tl: 'Andhra Spicy', spice: 'dried_red_chili', cats: ['comfort', 'bachelor'], accentBg: '#FEE2E2' },
  { id: 'hyderabadi', en: 'Hyderabadi', ta: 'ஹைதராபாதி', tl: 'Hyderabadi', spice: 'biryani_masala', cats: ['comfort'], accentBg: '#FEF3C7' },
  { id: 'punjabi', en: 'Punjabi', ta: 'பஞ்சாபி', tl: 'Punjabi', spice: 'garam_masala', cats: ['comfort'], accentBg: '#FFEDD5' },
  { id: 'dhaba', en: 'Dhaba', ta: 'தாபா', tl: 'Dhaba', spice: 'butter', cats: ['comfort', 'bachelor'], accentBg: '#FEF08A' },
  { id: 'gujarati', en: 'Gujarati', ta: 'குஜராத்தி', tl: 'Gujarati', spice: 'sugar', cats: ['healthy', 'snacks'], accentBg: '#FEF9C3' },
  { id: 'bengali', en: 'Bengali', ta: 'பெங்காலி', tl: 'Bengali', spice: 'mustard_seeds', cats: ['comfort'], accentBg: '#FFEDD5' },
  { id: 'rajasthani', en: 'Rajasthani', ta: 'ராஜஸ்தானி', tl: 'Rajasthani', spice: 'cumin_powder', cats: ['comfort'], accentBg: '#FEE2E2' },
  { id: 'mumbai', en: 'Mumbai Street', ta: 'மும்பை ஸ்ட்ரீட்', tl: 'Mumbai Street', spice: 'chaat_masala', cats: ['snacks', 'bachelor'], accentBg: '#FEF08A' },
  { id: 'hostel', en: 'Hostel Express', ta: 'ஹாஸ்டல் எக்ஸ்பிரஸ்', tl: 'Hostel Express', spice: 'black_pepper', cats: ['bachelor', 'snacks'], accentBg: '#E7F3EC' },
  { id: 'homestyle', en: 'Homestyle', ta: 'வீட்டுமுறை', tl: 'Veetu Murai', spice: 'curry_leaves', cats: ['tamil', 'healthy'], accentBg: '#EFF6FF' },
];

const STARS: StarDef[] = [
  { id: 'potato', ing: 'potato', en: 'Potato', ta: 'உருளைக்கிழங்கு', tl: 'Urulai', emoji: '🥔', diet: 'veg', amount: 2, unit: '' },
  { id: 'brinjal', ing: 'brinjal', en: 'Brinjal', ta: 'கத்திரிக்காய்', tl: 'Kathirikkai', emoji: '🍆', diet: 'veg', amount: 2, unit: '' },
  { id: 'okra', ing: 'okra', en: 'Okra', ta: 'வெண்டைக்காய்', tl: 'Vendakkai', emoji: '🫛', diet: 'veg', amount: 200, unit: 'g' },
  { id: 'mushroom', ing: 'mushroom', en: 'Mushroom', ta: 'காளான்', tl: 'Kaalan', emoji: '🍄', diet: 'veg', amount: 200, unit: 'g' },
  { id: 'paneer', ing: 'paneer', en: 'Paneer', ta: 'பன்னீர்', tl: 'Paneer', emoji: '🧀', diet: 'veg', amount: 180, unit: 'g' },
  { id: 'soya', ing: 'soya_chunks', en: 'Soya Chunks', ta: 'சோயா சங்க்ஸ்', tl: 'Meal Maker', emoji: '🟤', diet: 'veg', amount: 1, unit: 'cup' },
  { id: 'egg', ing: 'egg', en: 'Egg', ta: 'முட்டை', tl: 'Muttai', emoji: '🥚', diet: 'egg', amount: 3, unit: '' },
  { id: 'chicken', ing: 'chicken', en: 'Chicken', ta: 'சிக்கன்', tl: 'Chicken', emoji: '🍗', diet: 'nonveg', amount: 250, unit: 'g' },
  { id: 'fish', ing: 'fish', en: 'Fish', ta: 'மீன்', tl: 'Meen', emoji: '🐟', diet: 'nonveg', amount: 250, unit: 'g' },
  { id: 'prawn', ing: 'prawn', en: 'Prawn', ta: 'இறால்', tl: 'Eral', emoji: '🦐', diet: 'nonveg', amount: 200, unit: 'g' },
  { id: 'mutton', ing: 'mutton', en: 'Mutton', ta: 'மட்டன்', tl: 'Mutton', emoji: '🥩', diet: 'nonveg', amount: 250, unit: 'g' },
  { id: 'gobi', ing: 'cauliflower', en: 'Cauliflower', ta: 'காலிஃபிளவர்', tl: 'Gobi', emoji: '🥦', diet: 'veg', amount: 1.5, unit: 'cup' },
  { id: 'cabbage', ing: 'cabbage', en: 'Cabbage', ta: 'முட்டைக்கோஸ்', tl: 'Muttaikose', emoji: '🥬', diet: 'veg', amount: 2, unit: 'cup' },
  { id: 'carrot', ing: 'carrot', en: 'Carrot', ta: 'கேரட்', tl: 'Carrot', emoji: '🥕', diet: 'veg', amount: 1.5, unit: '' },
  { id: 'beetroot', ing: 'beetroot', en: 'Beetroot', ta: 'பீட்ரூட்', tl: 'Beetroot', emoji: '🟣', diet: 'veg', amount: 1, unit: '' },
  { id: 'spinach', ing: 'spinach', en: 'Spinach', ta: 'கீரை', tl: 'Keerai', emoji: '🥬', diet: 'veg', amount: 2, unit: 'cup' },
  { id: 'corn', ing: 'sweet_corn', en: 'Sweet Corn', ta: 'ஸ்வீட் கார்ன்', tl: 'Sweet Corn', emoji: '🌽', diet: 'veg', amount: 1, unit: 'cup' },
  { id: 'chana', ing: 'chickpeas', en: 'Chickpea', ta: 'சுண்டல் கடலை', tl: 'Chana', emoji: '🫘', diet: 'veg', amount: 1, unit: 'cup' },
  { id: 'blackchana', ing: 'black_chana', en: 'Black Chana', ta: 'கருப்பு கடலை', tl: 'Kala Chana', emoji: '🫘', diet: 'veg', amount: 1, unit: 'cup' },
  { id: 'rajma', ing: 'rajma', en: 'Rajma', ta: 'ராஜ்மா', tl: 'Rajma', emoji: '🫘', diet: 'veg', amount: 1, unit: 'cup' },
];

const FORMATS: FormatDef[] = [
  {
    id: 'masala',
    en: 'Masala',
    ta: 'மசாலா',
    tl: 'Masala',
    subEn: 'Rich spiced onion-tomato skillet curry',
    subTa: 'சுவையான வெங்காய-தக்காளி மசாலா',
    subTl: 'Suvaiyana vengaya-thakkali masala',
    prep: 6,
    cook: 14,
    extra: ['onion', 'tomato', 'garlic', 'oil', 'turmeric', 'chili_powder', 'salt'],
    opt: ['coriander', 'curry_leaves'],
    cats: ['comfort'],
    timerSec: 420,
    timerLabel: 'Simmer masala',
  },
  {
    id: 'pepper-fry',
    en: 'Pepper Fry',
    ta: 'மிளகு வறுவல்',
    tl: 'Milagu Varuval',
    subEn: 'Cracked black-pepper aromatic dry roast',
    subTa: 'காரசாரமான மிளகு வறுவல்',
    subTl: 'Karasaramana milagu varuval',
    prep: 5,
    cook: 12,
    extra: ['onion', 'garlic', 'black_pepper', 'oil', 'salt'],
    opt: ['curry_leaves', 'lemon'],
    cats: ['tamil', 'healthy'],
    timerSec: 360,
    timerLabel: 'Roast pepper fry',
  },
  {
    id: 'varuval',
    en: 'Roast (Varuval)',
    ta: 'ரோஸ்ட்',
    tl: 'Roast',
    subEn: 'Golden crisp pan-roasted spiced side',
    subTa: 'மொறுமொறுப்பான கார வறுவல்',
    subTl: 'Morumoruppana kara varuval',
    prep: 5,
    cook: 14,
    extra: ['onion', 'chili_powder', 'turmeric', 'oil', 'salt'],
    opt: ['curry_leaves'],
    cats: ['tamil', 'sides'],
    timerSec: 360,
    timerLabel: 'Crisp roast',
  },
  {
    id: 'sadam',
    en: 'Sadam (Rice)',
    ta: 'சாதம்',
    tl: 'Sadam',
    subEn: 'Fluffy tempered lunchbox flavored rice',
    subTa: 'மணமான சுவையான லஞ்ச்பாக்ஸ் சாதம்',
    subTl: 'Manamana lunchbox sadam',
    prep: 4,
    cook: 9,
    extra: ['rice', 'onion', 'oil', 'salt'],
    opt: ['coriander', 'curry_leaves'],
    cats: ['tamil', 'bachelor'],
    timerSec: 180,
    timerLabel: 'Toss sadam',
  },
  {
    id: 'pulao',
    en: 'Pulao',
    ta: 'புலாவ்',
    tl: 'Pulao',
    subEn: 'Fragrant one-pot aromatic spiced rice',
    subTa: 'வாசனையான ஒன்-பாட் புலாவ்',
    subTl: 'Vasanaiyana one-pot pulao',
    prep: 6,
    cook: 18,
    extra: ['raw_rice', 'onion', 'ghee', 'salt', 'water'],
    opt: ['mint', 'coriander'],
    cats: ['comfort', 'healthy'],
    timerSec: 600,
    timerLabel: 'Simmer pulao',
  },
  {
    id: 'biryani',
    en: 'Biryani',
    ta: 'பிரியாணி',
    tl: 'Biryani',
    subEn: 'Flavor-packed regional dum-style biryani',
    subTa: 'அசத்தலான தம் ஸ்டைல் பிரியாணி',
    subTl: 'Asathalana dum style biryani',
    prep: 10,
    cook: 22,
    extra: ['raw_rice', 'onion', 'tomato', 'biryani_masala', 'curd', 'oil', 'salt'],
    opt: ['mint', 'coriander'],
    cats: ['comfort'],
    timerSec: 720,
    timerLabel: 'Dum biryani',
  },
  {
    id: 'poriyal',
    en: 'Poriyal',
    ta: 'பொரியல்',
    tl: 'Poriyal',
    subEn: 'Light coconut-mustard everyday stir-fry',
    subTa: 'தேங்காய் தூவிய சுவையான பொரியல்',
    subTl: 'Thengai thooviya poriyal',
    prep: 5,
    cook: 10,
    extra: ['mustard_seeds', 'coconut', 'oil', 'salt'],
    opt: ['curry_leaves', 'green_chili'],
    cats: ['tamil', 'healthy', 'sides'],
    timerSec: 300,
    timerLabel: 'Stir-fry poriyal',
  },
  {
    id: 'kuzhambu',
    en: 'Kuzhambu',
    ta: 'குழம்பு',
    tl: 'Kuzhambu',
    subEn: 'Tangy traditional rice gravy with spices',
    subTa: 'சுவையான பாரம்பரிய குழம்பு',
    subTl: 'Suvaiyana parambariya kuzhambu',
    prep: 7,
    cook: 18,
    extra: ['onion', 'tomato', 'sambar_powder', 'tamarind', 'oil', 'salt'],
    opt: ['curry_leaves', 'coriander'],
    cats: ['tamil', 'comfort'],
    timerSec: 480,
    timerLabel: 'Simmer kuzhambu',
  },
  {
    id: 'kootu',
    en: 'Kootu',
    ta: 'கூட்டு',
    tl: 'Kootu',
    subEn: 'Mild creamy moong-dal & coconut stew',
    subTa: 'பருப்பு தேங்காய் சேர்ந்த கூட்டு',
    subTl: 'Paruppu thengai kootu',
    prep: 6,
    cook: 15,
    extra: ['moong_dal', 'coconut', 'cumin_seeds', 'oil', 'salt'],
    opt: ['curry_leaves'],
    cats: ['tamil', 'healthy', 'sides'],
    timerSec: 420,
    timerLabel: 'Cook kootu',
  },
  {
    id: 'thokku',
    en: 'Thokku',
    ta: 'தொக்கு',
    tl: 'Thokku',
    subEn: 'Thick jammy spicy masala for rice & dosa',
    subTa: 'சாதம் & தோசைக்கு ஏற்ற தொக்கு',
    subTl: 'Sadam & dosaikku etra thokku',
    prep: 5,
    cook: 16,
    extra: ['tomato', 'garlic', 'chili_powder', 'oil', 'salt'],
    opt: ['curry_leaves'],
    cats: ['tamil', 'sides'],
    timerSec: 480,
    timerLabel: 'Reduce thokku',
  },
  {
    id: 'soup',
    en: 'Pepper Soup',
    ta: 'மிளகு சூப்',
    tl: 'Milagu Soup',
    subEn: 'Warm soothing garlic-pepper comfort broth',
    subTa: 'ஆரோக்கியமான சூடான மிளகு சூப்',
    subTl: 'Aarokiyamana soodana milagu soup',
    prep: 4,
    cook: 12,
    extra: ['water', 'garlic', 'black_pepper', 'cumin_seeds', 'salt'],
    opt: ['coriander'],
    cats: ['healthy', 'sides'],
    timerSec: 420,
    timerLabel: 'Simmer soup',
  },
  {
    id: 'stir-fry',
    en: 'Garlic Stir-Fry',
    ta: 'கார்லிக் ஃப்ரை',
    tl: 'Garlic Stir-Fry',
    subEn: 'Fast smoky high-heat wok toss',
    subTa: 'சுவையான வேகமான பூண்டு வதக்கல்',
    subTl: 'Vegamana poondu stir-fry',
    prep: 4,
    cook: 7,
    extra: ['garlic', 'onion', 'soy_sauce', 'oil', 'salt'],
    opt: ['coriander'],
    cats: ['bachelor', 'healthy'],
    timerSec: 180,
    timerLabel: 'Toss stir-fry',
  },
  {
    id: 'chaat-bowl',
    en: 'Chaat Bowl',
    ta: 'சாட் பவுல்',
    tl: 'Chaat Bowl',
    subEn: 'Zesty tangy street-style protein cup',
    subTa: 'புளிப்பும் காரமும் நிறைந்த சாட்',
    subTl: 'Tangy street-style chaat bowl',
    prep: 5,
    cook: 5,
    extra: ['onion', 'tomato', 'lemon', 'chaat_masala', 'salt'],
    opt: ['coriander'],
    cats: ['snacks', 'healthy'],
    timerSec: 120,
    timerLabel: 'Toss chaat',
  },
  {
    id: 'tikki',
    en: 'Cutlet (Tikki)',
    ta: 'கட்லெட்',
    tl: 'Cutlet',
    subEn: 'Crisp golden shallow-fried tea-time patty',
    subTa: 'மொறுமொறுப்பான டீ-டைம் கட்லெட்',
    subTl: 'Morumoruppana tea-time cutlet',
    prep: 8,
    cook: 10,
    extra: ['potato', 'onion', 'besan', 'oil', 'salt'],
    opt: ['coriander', 'ketchup'],
    cats: ['snacks'],
    timerSec: 240,
    timerLabel: 'Pan-fry cutlet',
  },
  {
    id: 'wrap',
    en: 'Chapati Roll',
    ta: 'சப்பாத்தி ரோல்',
    tl: 'Chapati Roll',
    subEn: 'Quick street-style stuffed flatbread wrap',
    subTa: 'சூப்பரான ஸ்ட்ரீட் ஸ்டைல் ரோல்',
    subTl: 'Superana street-style wrap',
    prep: 4,
    cook: 7,
    extra: ['chapati', 'onion', 'chili_powder', 'oil', 'salt'],
    opt: ['ketchup', 'coriander'],
    cats: ['bachelor', 'snacks'],
    timerSec: 180,
    timerLabel: 'Toast roll',
  },
  {
    id: 'toast',
    en: 'Masala Toast',
    ta: 'மசாலா டோஸ்ட்',
    tl: 'Masala Toast',
    subEn: 'Crispy buttered skillet breakfast sandwich',
    subTa: 'வெண்ணெய் தடவிய மொறுமொறு டோஸ்ட்',
    subTl: 'Vennai thadaviya crispy toast',
    prep: 4,
    cook: 6,
    extra: ['bread', 'butter', 'onion', 'black_pepper', 'salt'],
    opt: ['cheese', 'ketchup'],
    cats: ['bachelor', 'snacks'],
    timerSec: 180,
    timerLabel: 'Toast sandwich',
  },
  {
    id: 'uttapam',
    en: 'Uttapam',
    ta: 'ஊத்தப்பம்',
    tl: 'Uttapam',
    subEn: 'Thick fluffy savory tiffin pancake',
    subTa: 'மென்மையான சுவையான ஊத்தப்பம்',
    subTl: 'Soft & tasty tiffin uttapam',
    prep: 4,
    cook: 8,
    extra: ['idli_batter', 'onion', 'oil', 'salt'],
    opt: ['coriander', 'idli_podi'],
    cats: ['tamil', 'snacks'],
    timerSec: 150,
    timerLabel: 'Cook uttapam',
  },
  {
    id: 'noodles',
    en: 'Fried Noodles',
    ta: 'ஃப்ரைடு நூடுல்ஸ்',
    tl: 'Fried Noodles',
    subEn: 'Fast hostel-style spicy wok noodles',
    subTa: 'விரைவான ஹாஸ்டல் ஸ்பெஷல் நூடுல்ஸ்',
    subTl: 'Fast hostel special noodles',
    prep: 4,
    cook: 8,
    extra: ['noodles', 'onion', 'soy_sauce', 'oil', 'salt'],
    opt: ['coriander'],
    cats: ['bachelor', 'snacks'],
    timerSec: 180,
    timerLabel: 'Simmer noodles',
  },
  {
    id: 'kurma',
    en: 'Kurma',
    ta: 'குருமா',
    tl: 'Kurma',
    subEn: 'Creamy aromatic coconut-cashew gravy',
    subTa: 'தேங்காய் முந்திரி சேர்த்த குருமா',
    subTl: 'Thengai mundhiri kurma',
    prep: 8,
    cook: 16,
    extra: ['onion', 'tomato', 'coconut', 'fennel_seeds', 'oil', 'salt'],
    opt: ['coriander', 'curry_leaves'],
    cats: ['tamil', 'comfort'],
    timerSec: 420,
    timerLabel: 'Simmer kurma',
  },
  {
    id: 'stew',
    en: 'Coconut Stew',
    ta: 'இஸ்டூ',
    tl: 'Coconut Stew',
    subEn: 'Mild silky comforting coconut-milk curry',
    subTa: 'மென்மையான தேங்காய்ப்பால் இஸ்டூ',
    subTl: 'Creamy thengai-paal stew',
    prep: 6,
    cook: 15,
    extra: ['coconut_milk', 'onion', 'ginger', 'green_chili', 'oil', 'salt'],
    opt: ['curry_leaves'],
    cats: ['healthy', 'comfort'],
    timerSec: 360,
    timerLabel: 'Simmer stew',
  },
];

function buildUniqueIngredients(ids: string[], optIds: string[]): RecipeIngredient[] {
  const seen = new Set<string>();
  const out: RecipeIngredient[] = [];
  for (const id of ids) {
    if (!seen.has(id)) {
      seen.add(id);
      out.push({
        ingredientId: id,
        amount: id === 'salt' ? null : 1,
        unit:
          id === 'salt'
            ? 'to taste'
            : id === 'oil' || id === 'ghee' || id === 'butter'
              ? 'tbsp'
              : id === 'water' || id === 'rice' || id === 'raw_rice' || id === 'coconut' || id === 'coconut_milk'
                ? 'cup'
                : 'tsp',
        scalable: id !== 'salt',
        roundMode: 'half',
      });
    }
  }
  for (const id of optIds) {
    if (!seen.has(id)) {
      seen.add(id);
      out.push({
        ingredientId: id,
        amount: null,
        unit: 'garnish',
        scalable: false,
        optional: true,
      });
    }
  }
  return out;
}

/**
 * Generates exactly 10,000 (25 styles × 20 stars × 20 formats) deterministic,
 * authentic regional recipes with full English, Tamil (தமிழ்), and Tanglish labels.
 */
export function generate10kRecipes(): Recipe[] {
  const list: Recipe[] = [];
  for (let si = 0; si < STYLES.length; si++) {
    const s = STYLES[si];
    for (let ti = 0; ti < STARS.length; ti++) {
      const star = STARS[ti];
      for (let fi = 0; fi < FORMATS.length; fi++) {
        const f = FORMATS[fi];
        const catSet = new Set<RecipeCategory>([...s.cats, ...f.cats]);
        const ingredients = buildUniqueIngredients(
          [star.ing, s.spice, ...f.extra],
          f.opt,
        );
        // Set realistic amount for the star ingredient
        ingredients[0] = {
          ingredientId: star.ing,
          amount: star.amount,
          unit: star.unit,
          scalable: true,
          roundMode: star.unit === 'g' ? 'whole' : 'half',
        };

        list.push({
          id: `r10k-${s.id}-${star.id}-${f.id}`,
          title: `${s.en} ${star.en} ${f.en}`,
          titleTa: `${s.ta} ${star.ta} ${f.ta}`,
          titleTanglish: `${s.tl} ${star.tl} ${f.tl}`,
          subtitle: `${f.subEn} · ${s.en} style`,
          subtitleTa: `${s.ta} ஸ்டைல் · ${f.subTa}`,
          subtitleTanglish: `${s.tl} style · ${f.subTl}`,
          emoji: star.emoji,
          accentBg: s.accentBg,
          categories: Array.from(catSet),
          diet: star.diet,
          prepMinutes: f.prep,
          cookMinutes: f.cook,
          difficulty: f.cook > 16 ? 'Medium' : 'Easy',
          baseServings: 2,
          ingredients,
          steps: [
            {
              text: `Prep ${star.en.toLowerCase()} cleanly and gather your ${s.en} spice blend (${s.spice.replace(/_/g, ' ')}).`,
              textTa: `${star.ta} நன்றாக கழுவி நறுக்கி, ${s.ta} மசாலாப் பொருட்களை தயாராக எடுத்து வைக்கவும்.`,
              textTanglish: `${star.tl} nalla clean panni cut panni, ${s.tl} masala porutkalai ready ah eduthu vainga.`,
            },
            {
              text: 'Heat oil/ghee in a pan on medium flame. Temper aromatics and sauté until golden and fragrant.',
              textTa: 'வாணலியில் எண்ணெய் அல்லது நெய் சூடாக்கி, நறுமணப் பொருட்களை சேர்த்து பொன்னிறமாக வதக்கவும்.',
              textTanglish: 'Pan la ennai illa nei soodu panni, aromatics ah golden aagura varai vadhakkunga.',
              timerSeconds: 120,
              timerLabel: 'Sauté aromatics',
              timerLabelTa: 'வதக்கவும்',
              timerLabelTanglish: 'Vadhakkunga',
            },
            {
              text: `Add ${star.en.toLowerCase()} with remaining core ingredients. Cook until tender and well coated.`,
              textTa: `${star.ta} மற்றும் மீதமுள்ள முக்கிய பொருட்களை சேர்த்து நன்கு வேகும் வரை சமைக்கவும்.`,
              textTanglish: `${star.tl} & meedhi porutkalai serthu, nalla vegura varai cook pannunga.`,
              timerSeconds: f.timerSec,
              timerLabel: f.timerLabel,
              timerLabelTa: `${f.ta} சமைக்கவும்`,
              timerLabelTanglish: `${f.tl} cook pannunga`,
            },
            {
              text: 'Adjust salt and spice, garnish fresh, and serve piping hot!',
              textTa: 'உப்பு மற்றும் காரம் சரிபார்த்து, கொத்தமல்லி தூவி சூடாகப் பரிமாறவும்!',
              textTanglish: 'Uppu & kaaram check panni, fresh ah garnish panni sooda serve pannunga!',
            },
          ],
        });
      }
    }
  }
  return list;
}

export const RECIPES_10K: Recipe[] = generate10kRecipes();
