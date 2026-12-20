export type AppLanguage = 'en' | 'ta' | 'tanglish';

export interface UIStrings {
  // Nav
  navFridge: string;
  navRecipes: string;
  navMasalas: string;
  navSaved: string;
  navPantry: string;
  // Fridge
  fridgeTitle: string;
  fridgeSubtitle: string;
  searchIngredientsPlaceholder: string;
  clear: string;
  starterBaskets: string;
  quickPicks: string;
  browseByCategory: string;
  showAll: string;
  compactView: string;
  noIngredientFound: string;
  tryAnotherSpelling: string;
  pantryIncluded: string;
  // Recipes
  matchedRecipes: string;
  allRecipes: string;
  readyNow: string;
  oneItemAway: string;
  edit: string;
  pickItems: string;
  searchRecipePlaceholder: string;
  noExactMatches: string;
  showAllRecipes: string;
  addItems: string;
  loadMore: string;
  remaining: string;
  missing: string;
  swap: string;
  // Diet
  dietAll: string;
  dietVeg: string;
  dietEgg: string;
  dietNonVeg: string;
  // Filters
  filterAll: string;
  filterReady: string;
  filterOneAway: string;
  filterQuick15: string;
  filterTamil: string;
  filterBachelor: string;
  filterComfort: string;
  filterHealthy: string;
  filterSnacks: string;
  filterSides: string;
  // Sheet & Cook Mode
  servings: string;
  quantitiesScale: string;
  iHaveThis: string;
  sendListWA: string;
  inYourFridge: string;
  assumedPantry: string;
  optionalGarnish: string;
  steps: string;
  whatsapp: string;
  startCooking: string;
  prev: string;
  nextStep: string;
  finishDish: string;
  dinnerServed: string;
  backToRecipes: string;
  screenAwake: string;
  stepOf: string;
  timerDone: string;
  // Saved
  savedTitle: string;
  savedSubtitle: string;
  noBookmarks: string;
  noBookmarksHint: string;
  exploreRecipes: string;
  // Pantry
  pantryTitle: string;
  pantrySubtitle: string;
  assumedStaples: string;
  resetDefaults: string;
  lateNightMode: string;
  lateNightHint: string;
  defaultDiet: string;
  languageLabel: string;
  dark: string;
  light: string;
}

const EN: UIStrings = {
  navFridge: 'Fridge',
  navRecipes: 'Recipes',
  navMasalas: 'Masalas',
  navSaved: 'Saved',
  navPantry: 'Pantry',
  fridgeTitle: "What's in your fridge?",
  fridgeSubtitle: 'Search in English, Tamil, or Hindi — e.g. vengayam, pyaz, dhania',
  searchIngredientsPlaceholder: 'Search onion, thakkali, paneer, maggi...',
  clear: 'Clear',
  starterBaskets: '1-Tap Starter Baskets',
  quickPicks: 'Quick Picks',
  browseByCategory: 'Browse by Category',
  showAll: 'Show all',
  compactView: 'Compact view',
  noIngredientFound: 'No ingredient found for',
  tryAnotherSpelling: 'Try another spelling or browse categories below.',
  pantryIncluded: 'pantry staples included',
  matchedRecipes: 'Matched Recipes',
  allRecipes: 'All Recipes',
  readyNow: 'Ready Now · 100%',
  oneItemAway: '1 item away!',
  edit: 'Edit',
  pickItems: '+ Pick items',
  searchRecipePlaceholder: 'Search 1M+ recipes (Bengal, American, Japanese)...',
  noExactMatches: 'No exact matches for this filter',
  showAllRecipes: 'Show all recipes',
  addItems: 'Add items',
  loadMore: 'Load',
  remaining: 'remaining',
  missing: 'Missing:',
  swap: 'Swap:',
  dietAll: 'All',
  dietVeg: 'Veg',
  dietEgg: 'Egg',
  dietNonVeg: 'Non-Veg',
  filterAll: 'All',
  filterReady: 'Ready Now',
  filterOneAway: '1 Item Away',
  filterQuick15: '≤ 15 min',
  filterTamil: 'Tamil',
  filterBachelor: 'Bachelor',
  filterComfort: 'Comfort',
  filterHealthy: 'Healthy',
  filterSnacks: 'Snacks',
  filterSides: 'Sides',
  servings: 'Servings',
  quantitiesScale: 'Quantities scale smartly',
  iHaveThis: 'I have this!',
  sendListWA: 'Send list to WhatsApp',
  inYourFridge: 'In Your Fridge',
  assumedPantry: 'Assumed Pantry Staples',
  optionalGarnish: 'Optional / Garnish',
  steps: 'Steps',
  whatsapp: 'WhatsApp',
  startCooking: 'Start Cooking',
  prev: 'Prev',
  nextStep: 'Next Step',
  finishDish: 'Finish Dish',
  dinnerServed: 'Dinner is served!',
  backToRecipes: 'Back to Recipes',
  screenAwake: 'Screen kept awake',
  stepOf: 'Step',
  timerDone: 'Timer done!',
  savedTitle: 'Saved Recipes',
  savedSubtitle: 'Stored offline on your device for quick weeknight cooking',
  noBookmarks: 'No bookmarks yet',
  noBookmarksHint: 'Tap the bookmark icon on any recipe to keep your favorites one tap away.',
  exploreRecipes: 'Explore Recipes',
  pantryTitle: 'Pantry & Preferences',
  pantrySubtitle: 'Items toggled ON are assumed always available so matching stays fast & accurate.',
  assumedStaples: 'Assumed Pantry Staples',
  resetDefaults: 'Reset defaults',
  lateNightMode: 'Late-Night Cook Mode',
  lateNightHint: 'Switch between warm light & cozy dark theme',
  defaultDiet: 'Default Diet Filter',
  languageLabel: 'App Language',
  dark: 'Dark',
  light: 'Light',
};

const TA: UIStrings = {
  navFridge: 'ஃபிரிட்ஜ்',
  navRecipes: 'சமையல்',
  navMasalas: 'மசாலா',
  navSaved: 'சேமிப்பு',
  navPantry: 'செட்டிங்',
  fridgeTitle: 'உங்க ஃபிரிட்ஜ்ல என்ன இருக்கு?',
  fridgeSubtitle: 'தமிழ், Tanglish, ஆங்கிலம்ல தேடுங்க — உ.தா. வெங்காயம், தக்காளி',
  searchIngredientsPlaceholder: 'வெங்காயம், தக்காளி, பன்னீர், முட்டை தேடுங்க...',
  clear: 'நீக்கு',
  starterBaskets: 'ஒரே டாப் பேஸ்கெட்',
  quickPicks: 'முக்கிய பொருட்கள்',
  browseByCategory: 'வகைப்படி பாருங்க',
  showAll: 'எல்லாம் காட்டு',
  compactView: 'சுருக்கமாக',
  noIngredientFound: 'பொருள் கிடைக்கவில்லை:',
  tryAnotherSpelling: 'வேறு எழுத்தில் தேடுங்க அல்லது கீழே பாருங்க.',
  pantryIncluded: 'அடிப்படை மசாலா சேர்க்கப்பட்டது',
  matchedRecipes: 'பொருந்தும் சமையல்கள்',
  allRecipes: 'அனைத்து சமையல்கள்',
  readyNow: 'உடனே செய்யலாம் · 100%',
  oneItemAway: '1 பொருள் மட்டும்!',
  edit: 'மாற்று',
  pickItems: '+ பொருள் சேர்',
  searchRecipePlaceholder: '10 லட்சம்+ சமையல்களில் தேடுங்க...',
  noExactMatches: 'இந்த வடிகட்டலுக்கு சமையல் இல்லை',
  showAllRecipes: 'எல்லாம் காட்டு',
  addItems: 'பொருள் சேர்',
  loadMore: 'மேலும்',
  remaining: 'மீதி',
  missing: 'இல்லாதது:',
  swap: 'மாற்று:',
  dietAll: 'எல்லாம்',
  dietVeg: 'சைவம்',
  dietEgg: 'முட்டை',
  dietNonVeg: 'அசைவம்',
  filterAll: 'எல்லாம்',
  filterReady: 'உடனே',
  filterOneAway: '1 பொருள்',
  filterQuick15: '≤ 15 நிமி',
  filterTamil: 'தமிழ்',
  filterBachelor: 'பேச்சிலர்',
  filterComfort: 'சுவையானது',
  filterHealthy: 'ஆரோக்கியம்',
  filterSnacks: 'ஸ்நாக்ஸ்',
  filterSides: 'சைட் டிஷ்',
  servings: 'பரிமாற்றம்',
  quantitiesScale: 'அளவு தானாக மாறும்',
  iHaveThis: 'இது என்கிட்ட இருக்கு!',
  sendListWA: 'WhatsApp-ல் அனுப்பு',
  inYourFridge: 'உங்களிடம் உள்ளவை',
  assumedPantry: 'அடிப்படை சமையலறை பொருட்கள்',
  optionalGarnish: 'விருப்பப் பொருட்கள்',
  steps: 'செய்முறை',
  whatsapp: 'WhatsApp',
  startCooking: 'சமைக்க தொடங்கு',
  prev: 'முந்தையது',
  nextStep: 'அடுத்த படி',
  finishDish: 'முடிந்தது',
  dinnerServed: 'சுவையான உணவு ரெடி!',
  backToRecipes: 'சமையல் பட்டியலுக்கு',
  screenAwake: 'திரை ஆஃப் ஆகாது',
  stepOf: 'படி',
  timerDone: 'டைமர் முடிந்தது!',
  savedTitle: 'சேமித்த சமையல்கள்',
  savedSubtitle: 'இன்டர்நெட் இல்லாமலும் எப்போதும் பார்க்கலாம்',
  noBookmarks: 'இன்னும் எதுவும் சேமிக்கவில்லை',
  noBookmarksHint: 'பிடித்த சமையலை சேமிக்க புக்மார்க் ஐகானை டாப் பண்ணுங்க.',
  exploreRecipes: 'சமையல் பாருங்க',
  pantryTitle: 'சமையலறை & அமைப்புகள்',
  pantrySubtitle: 'ON செய்த பொருட்கள் எப்போதும் வீட்டில் இருப்பதாகக் கொள்ளப்படும்.',
  assumedStaples: 'அடிப்படை பொருட்கள்',
  resetDefaults: 'மீட்டமை',
  lateNightMode: 'இரவு சமையல் தீம்',
  lateNightHint: 'வெளிச்சம் மற்றும் இருள் தீம் மாற்றவும்',
  defaultDiet: 'உணவு வகை',
  languageLabel: 'மொழி / Language',
  dark: 'இருள்',
  light: 'வெளிச்சம்',
};

const TANGLISH: UIStrings = {
  navFridge: 'Fridge',
  navRecipes: 'Samayal',
  navMasalas: 'Masalas',
  navSaved: 'Saved',
  navPantry: 'Pantry',
  fridgeTitle: 'Unga fridge la enna irukku?',
  fridgeSubtitle: 'Tamil, Tanglish, or English la thedunga — e.g. vengayam, thakkali',
  searchIngredientsPlaceholder: 'Vengayam, thakkali, paneer, muttai thedunga...',
  clear: 'Clear',
  starterBaskets: '1-Tap Starter Baskets',
  quickPicks: 'Mukkiya Porutkal',
  browseByCategory: 'Category vaariya paaru',
  showAll: 'Ellam kaattu',
  compactView: 'Compact view',
  noIngredientFound: 'Porul kidaikala:',
  tryAnotherSpelling: 'Vera spelling la try pannunga illa keezha paaru.',
  pantryIncluded: 'basic masala included',
  matchedRecipes: 'Match Aana Dishes',
  allRecipes: 'Ella Recipes',
  readyNow: 'Udaney Seyyalam · 100%',
  oneItemAway: '1 porul mattum!',
  edit: 'Maathu',
  pickItems: '+ Porul ser',
  searchRecipePlaceholder: '1M+ recipes (Bengal, Chinese, American) thedunga...',
  noExactMatches: 'Indha filter ku match illa',
  showAllRecipes: 'Ella recipes kaattu',
  addItems: 'Porul ser',
  loadMore: 'Innum',
  remaining: 'meedhi',
  missing: 'Illadhadhu:',
  swap: 'Maathu:',
  dietAll: 'Ellam',
  dietVeg: 'Veg',
  dietEgg: 'Muttai',
  dietNonVeg: 'Non-Veg',
  filterAll: 'Ellam',
  filterReady: 'Ready Now',
  filterOneAway: '1 Porul',
  filterQuick15: '≤ 15 min',
  filterTamil: 'Tamil',
  filterBachelor: 'Bachelor',
  filterComfort: 'Comfort',
  filterHealthy: 'Healthy',
  filterSnacks: 'Snacks',
  filterSides: 'Sides',
  servings: 'Servings',
  quantitiesScale: 'Alavu automatic ah maarum',
  iHaveThis: 'Enkitta irukku!',
  sendListWA: 'WhatsApp la anuppu',
  inYourFridge: 'Unga Fridge la Irukkuradhu',
  assumedPantry: 'Basic Pantry Porutkal',
  optionalGarnish: 'Optional / Garnish',
  steps: 'Seymurai',
  whatsapp: 'WhatsApp',
  startCooking: 'Samaikka Start',
  prev: 'Pinnadi',
  nextStep: 'Adutha Step',
  finishDish: 'Mudinchudhu',
  dinnerServed: 'Samaichachu! Saapidalam!',
  backToRecipes: 'Recipes ku po',
  screenAwake: 'Screen on la irukkum',
  stepOf: 'Step',
  timerDone: 'Timer mudinchudhu!',
  savedTitle: 'Saved Recipes',
  savedSubtitle: 'Offline layum eppo venum naalum paarkalam',
  noBookmarks: 'Innum save pannala',
  noBookmarksHint: 'Pudicha recipe ah save panna bookmark icon tap pannunga.',
  exploreRecipes: 'Recipes Paaru',
  pantryTitle: 'Pantry & Settings',
  pantrySubtitle: 'ON la irukura porutkal veetla always irukkum nu assume pannum.',
  assumedStaples: 'Basic Pantry Porutkal',
  resetDefaults: 'Reset',
  lateNightMode: 'Night Cook Theme',
  lateNightHint: 'Light & cozy dark mode maathunga',
  defaultDiet: 'Default Diet Filter',
  languageLabel: 'Language / Mozhi',
  dark: 'Dark',
  light: 'Light',
};

export const UI_STRINGS: Record<AppLanguage, UIStrings> = {
  en: EN,
  ta: TA,
  tanglish: TANGLISH,
};

export const LANGUAGE_OPTIONS: { id: AppLanguage; label: string }[] = [
  { id: 'en', label: 'EN' },
  { id: 'ta', label: 'தமிழ்' },
  { id: 'tanglish', label: 'Tanglish' },
];
