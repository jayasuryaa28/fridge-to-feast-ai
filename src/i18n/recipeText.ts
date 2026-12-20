import type { Recipe, RecipeStep } from '../types/recipe';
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

// Lightweight culinary phrase translator for hand-crafted recipes that don't carry explicit textTa/textTanglish
const PHRASE_MAP_TA: [RegExp, string][] = [
  [/\bHeat oil or ghee in a pan\b/gi, 'வாணலியில் எண்ணெய் அல்லது நெய் சூடாக்கவும்'],
  [/\bHeat oil in a wide pan\b/gi, 'அகலமான வாணலியில் எண்ணெய் சூடாக்கவும்'],
  [/\bHeat oil in a pan\b/gi, 'வாணலியில் எண்ணெய் சூடாக்கவும்'],
  [/\bHeat oil in a kadai\b/gi, 'கடாயில் எண்ணெய் சூடாக்கவும்'],
  [/\bHeat ghee in a pan\b/gi, 'வாணலியில் நெய் சூடாக்கவும்'],
  [/\bHeat ghee\b/gi, 'நெய் சூடாக்கவும்'],
  [/\bHeat oil\b/gi, 'எண்ணெய் சூடாக்கவும்'],
  [/\bMelt butter\b/gi, 'வெண்ணெய் உருக்கவும்'],
  [/\bcrackle mustard seeds\b/gi, 'கடுகு தாளிக்கவும்'],
  [/\bsplutter cumin seeds\b/gi, 'சீரகம் தாளிக்கவும்'],
  [/\bcrackle cumin seeds\b/gi, 'சீரகம் தாளிக்கவும்'],
  [/\bcurry leaves\b/gi, 'கறிவேப்பிலை'],
  [/\bgreen chili(?:es)?\b/gi, 'பச்சை மிளகாய்'],
  [/\bchili powder\b/gi, 'மிளகாய் தூள்'],
  [/\bturmeric\b/gi, 'மஞ்சள் தூள்'],
  [/\bblack pepper\b/gi, 'மிளகு'],
  [/\bgaram masala\b/gi, 'கரம் மசாலா'],
  [/\bcoriander\b/gi, 'கொத்தமல்லி'],
  [/\bgarlic\b/gi, 'பூண்டு'],
  [/\bginger\b/gi, 'இஞ்சி'],
  [/\bonion(?:s)?\b/gi, 'வெங்காயம்'],
  [/\btomato(?:es)?\b/gi, 'தக்காளி'],
  [/\bpotato(?:es)?\b/gi, 'உருளைக்கிழங்கு'],
  [/\bcoconut\b/gi, 'தேங்காய்'],
  [/\blemon juice\b/gi, 'எலுமிச்சை சாறு'],
  [/\blemon\b/gi, 'எலுமிச்சை'],
  [/\bcooked rice\b/gi, 'வேகவைத்த சாதம்'],
  [/\brice\b/gi, 'சாதம்'],
  [/\bwater\b/gi, 'தண்ணீர்'],
  [/\bsalt\b/gi, 'உப்பு'],
  [/\bsugar\b/gi, 'சர்க்கரை'],
  [/\bcurd\b/gi, 'தயிர்'],
  [/\bmilk\b/gi, 'பால்'],
  [/\begg(?:s)?\b/gi, 'முட்டை'],
  [/\bchicken\b/gi, 'சிக்கன்'],
  [/\bpaneer\b/gi, 'பன்னீர்'],
  [/\bmushroom(?:s)?\b/gi, 'காளான்'],
  [/\bprawn(?:s)?\b/gi, 'இறால்'],
  [/\bfish\b/gi, 'மீன்'],
  [/\bmutton\b/gi, 'மட்டன்'],
  [/\bmedium heat\b/gi, 'மிதமான தீயில்'],
  [/\blow heat\b/gi, 'குறைந்த தீயில்'],
  [/\bhigh heat\b/gi, 'அதிக தீயில்'],
  [/\bmedium flame\b/gi, 'மிதமான தீயில்'],
  [/\blow flame\b/gi, 'குறைந்த தீயில்'],
  [/\bhigh flame\b/gi, 'அதிக தீயில்'],
  [/\buntil golden brown\b/gi, 'பொன்னிறமாகும் வரை'],
  [/\buntil golden\b/gi, 'பொன்னிறமாகும் வரை'],
  [/\buntil fragrant\b/gi, 'நல்ல மணம் வரும் வரை'],
  [/\buntil soft\b/gi, 'மென்மையாகும் வரை'],
  [/\buntil tender\b/gi, 'நன்கு வேகும் வரை'],
  [/\buntil crisp\b/gi, 'மொறுமொறுப்பாகும் வரை'],
  [/\bserve hot\b/gi, 'சூடாகப் பரிமாறவும்'],
  [/\bServe hot\b/g, 'சூடாகப் பரிமாறவும்'],
  [/\bServe warm\b/gi, 'வெதுவெதுப்பாகப் பரிமாறவும்'],
  [/\bGarnish with\b/gi, 'மேலே தூவி அலங்கரிக்கவும்:'],
  [/\bSauté\b/gi, 'வதக்கவும்:'],
  [/\bSimmer\b/gi, 'மிதமாக கொதிக்கவிடவும்:'],
  [/\bCover and cook\b/gi, 'மூடி வேகவைக்கவும்'],
  [/\bMix in\b/gi, 'சேர்த்து கலக்கவும்:'],
  [/\bFold in\b/gi, 'மெதுவாக கிளறவும்:'],
  [/\bAdd\b/gi, 'சேர்க்கவும்:'],
  [/\bStir in\b/gi, 'சேர்த்து கிளறவும்:'],
  [/\bTurn off the (?:stove|heat|flame)\b/gi, 'அடுப்பை அணைக்கவும்'],
  [/\bSet aside\b/gi, 'தனியாக எடுத்து வைக்கவும்'],
  [/\bminutes\b/gi, 'நிமிடங்கள்'],
  [/\bminute\b/gi, 'நிமிடம்'],
  [/\bseconds\b/gi, 'விநாடிகள்'],
];

const PHRASE_MAP_TANGLISH: [RegExp, string][] = [
  [/\bHeat oil or ghee in a pan\b/gi, 'Pan la ennai illa nei soodu pannunga'],
  [/\bHeat oil in a wide pan\b/gi, 'Agalamana pan la ennai soodu pannunga'],
  [/\bHeat oil in a pan\b/gi, 'Pan la ennai soodu pannunga'],
  [/\bHeat oil in a kadai\b/gi, 'Kadai la ennai soodu pannunga'],
  [/\bHeat ghee in a pan\b/gi, 'Pan la nei soodu pannunga'],
  [/\bHeat oil\b/gi, 'Ennai soodu pannunga'],
  [/\bHeat ghee\b/gi, 'Nei soodu pannunga'],
  [/\bMelt butter\b/gi, 'Butter urukkunga'],
  [/\bcrackle mustard seeds\b/gi, 'kadugu thaalichukonga'],
  [/\bsplutter cumin seeds\b/gi, 'jeeragam thaalichukonga'],
  [/\bcrackle cumin seeds\b/gi, 'jeeragam thaalichukonga'],
  [/\bcurry leaves\b/gi, 'karuveppilai'],
  [/\bgreen chili(?:es)?\b/gi, 'pachai milagai'],
  [/\bchili powder\b/gi, 'milagai thool'],
  [/\bturmeric\b/gi, 'manjal thool'],
  [/\bblack pepper\b/gi, 'milagu'],
  [/\bcoriander\b/gi, 'kothamalli'],
  [/\bgarlic\b/gi, 'poondu'],
  [/\bginger\b/gi, 'inji'],
  [/\bonion(?:s)?\b/gi, 'vengayam'],
  [/\btomato(?:es)?\b/gi, 'thakkali'],
  [/\bpotato(?:es)?\b/gi, 'urulaikizhangu'],
  [/\bcoconut\b/gi, 'thengai'],
  [/\blemon juice\b/gi, 'elumichai juice'],
  [/\bcooked rice\b/gi, 'sadham'],
  [/\bwater\b/gi, 'thanni'],
  [/\bsalt\b/gi, 'uppu'],
  [/\bsugar\b/gi, 'sarkkarai'],
  [/\bcurd\b/gi, 'thayir'],
  [/\bmilk\b/gi, 'paal'],
  [/\begg(?:s)?\b/gi, 'muttai'],
  [/\bmedium (?:heat|flame)\b/gi, 'medium flame la'],
  [/\blow (?:heat|flame)\b/gi, 'low flame la'],
  [/\bhigh (?:heat|flame)\b/gi, 'high flame la'],
  [/\buntil golden brown\b/gi, 'ponniram aagura varai'],
  [/\buntil golden\b/gi, 'golden aagura varai'],
  [/\buntil fragrant\b/gi, 'nalla vaasanai vara varai'],
  [/\buntil soft\b/gi, 'soft aagura varai'],
  [/\buntil tender\b/gi, 'nalla vegura varai'],
  [/\buntil crisp\b/gi, 'crispy aagura varai'],
  [/\bserve hot\b/gi, 'sooda serve pannunga'],
  [/\bServe warm\b/gi, 'sooda serve pannunga'],
  [/\bGarnish with\b/gi, 'Mela thoovi serve pannunga:'],
  [/\bSauté\b/gi, 'Vadhakkunga:'],
  [/\bSimmer\b/gi, 'Slow flame la kodhikka vidunga:'],
  [/\bCover and cook\b/gi, 'Moodi vachu vegavainga'],
  [/\bMix in\b/gi, 'Serthu mix pannunga:'],
  [/\bFold in\b/gi, 'Medhuva kilarunga:'],
  [/\bAdd\b/gi, 'Add pannunga:'],
  [/\bStir in\b/gi, 'Serthu kilarunga:'],
  [/\bTurn off the (?:stove|heat|flame)\b/gi, 'Stove off pannunga'],
  [/\bSet aside\b/gi, 'Thaniya eduthu vainga'],
  [/\bminutes\b/gi, 'nimisham'],
  [/\bminute\b/gi, 'nimisham'],
  [/\bseconds\b/gi, 'seconds'],
];

function applyPhraseMap(text: string, map: [RegExp, string][]): string {
  let out = text;
  for (const [pattern, replacement] of map) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

export function getStepText(step: RecipeStep, lang: AppLanguage): string {
  if (lang === 'ta') {
    if (step.textTa) return step.textTa;
    return applyPhraseMap(step.text, PHRASE_MAP_TA);
  }
  if (lang === 'tanglish') {
    if (step.textTanglish) return step.textTanglish;
    return applyPhraseMap(step.text, PHRASE_MAP_TANGLISH);
  }
  return step.text;
}

export function getStepTip(step: RecipeStep, lang: AppLanguage): string | undefined {
  if (!step.tip) return undefined;
  if (lang === 'ta') return step.tipTa ?? applyPhraseMap(step.tip, PHRASE_MAP_TA);
  if (lang === 'tanglish') return step.tipTanglish ?? applyPhraseMap(step.tip, PHRASE_MAP_TANGLISH);
  return step.tip;
}

export function getTimerLabel(step: RecipeStep, lang: AppLanguage): string {
  if (lang === 'ta') {
    return step.timerLabelTa ?? (step.timerLabel ? applyPhraseMap(step.timerLabel, PHRASE_MAP_TA) : 'டைமர்');
  }
  if (lang === 'tanglish') {
    return step.timerLabelTanglish ?? (step.timerLabel ? applyPhraseMap(step.timerLabel, PHRASE_MAP_TANGLISH) : 'Timer');
  }
  return step.timerLabel ?? 'Timer';
}
