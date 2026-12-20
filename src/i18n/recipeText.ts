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

/**
 * Natural, beginner-friendly sentence-level fallback for the earlier 558 hand-crafted
 * recipes that don't have explicit `textTa` / `textTanglish` properties.
 * Produces clean, readable full sentences instead of awkward half-English word swaps.
 */
function friendlySentenceTa(text: string): string {
  const s = text.toLowerCase();
  if (s.includes('turn off') || s.includes('switch off')) {
    return 'அடுப்பை அணைத்து, சூடு ஆறுவதற்கு முன்பே மெதுவாக கிளறி சூடாகப் பரிமாறவும்.';
  }
  if (s.includes('blend') || s.includes('grind') || s.includes('puree')) {
    return 'கொடுக்கப்பட்ட பொருட்களை மிக்ஸியில் சேர்த்து, தேவையான அளவு தண்ணீர் விட்டு நைசாக அரைத்துக் கொள்ளவும்.';
  }
  if (s.includes('pressure cook') || s.includes('whistle')) {
    return 'அனைத்தையும் குக்கரில் போட்டு, தேவையான தண்ணீர் சேர்த்து நன்கு மென்மையாகும் வரை வேகவைக்கவும்.';
  }
  if (s.includes('boil') && (s.includes('egg') || s.includes('potato'))) {
    return 'தேவையான அளவு தண்ணீரில் நன்கு வேகவைத்து, தோலை உரித்து தயாராக எடுத்து வைக்கவும்.';
  }
  if (s.includes('dry-roast') || s.includes('dry roast') || (s.includes('roast') && !s.includes('chicken'))) {
    return 'வாணலியில் எண்ணெய் இல்லாமல் குறைந்த தீயில் நல்ல மணம் வரும் வரை வறுத்து தனியாக வைக்கவும்.';
  }
  if (s.includes('marinate') || s.includes('coat')) {
    return 'முக்கிய பொருட்களை மசாலா மற்றும் உப்பு சேர்த்து நன்கு பிரட்டி 5 நிமிடம் ஊற வைக்கவும்.';
  }
  if (s.includes('melt butter') || s.includes('heat oil') || s.includes('heat ghee')) {
    if (s.includes('mustard')) {
      return 'வாணலியில் எண்ணெய் சூடாக்கி, கடுகு வெடித்ததும் மற்ற தாளிப்பு பொருட்களை சேர்த்து வதக்கவும்.';
    }
    if (s.includes('cumin')) {
      return 'வாணலியில் எண்ணெய் அல்லது நெய் சூடாக்கி, சீரகம் பொரிந்ததும் நறுக்கிய பொருட்களை சேர்த்து வதக்கவும்.';
    }
    return 'வாணலியில் எண்ணெய் அல்லது வெண்ணெய் சூடாக்கி, மிதமான தீயில் பொருட்களை பொன்னிறமாக வதக்கவும்.';
  }
  if (s.includes('sauté') || s.includes('saute') || s.includes('fry') || s.includes('caramelize')) {
    return 'மிதமான தீயில் நறுக்கிய பொருட்களை நல்ல மணம் மற்றும் பொன்னிறம் வரும் வரை வதக்கவும்.';
  }
  if (s.includes('whisk') || s.includes('mash')) {
    return 'ஒரு பாத்திரத்தில் பொருட்களை சேர்த்து கட்டி இல்லாமல் நன்கு கலந்து தயாராக வைக்கவும்.';
  }
  if (s.includes('pour') || s.includes('spread') || s.includes('dosa') || s.includes('tawa') || s.includes('pancake')) {
    return 'சூடான தவாவில் லேசாக எண்ணெய் தடவி, மாவை ஊற்றி இருபுறமும் பொன்னிறமாக சுட்டு எடுக்கவும்.';
  }
  if (s.includes('simmer') || s.includes('cover') || s.includes('steam')) {
    return 'மூடி போட்டு குறைந்த தீயில் நன்கு வேகும் வரை மெதுவாக கொதிக்கவிடவும்.';
  }
  if (s.includes('garnish') || s.includes('serve') || s.includes('devour') || s.includes('top with')) {
    return 'உப்பு, காரம் சரிபார்த்து, மேலே கொத்தமல்லி தூவி சூடாகப் பரிமாறவும்!';
  }
  if (s.includes('fold in') || s.includes('toss') || s.includes('mix in') || s.includes('stir in')) {
    return 'அனைத்து பொருட்களையும் சேர்த்து மசாலா நன்கு படும் வரை மெதுவாக கிளறி இறக்கவும்.';
  }
  if (s.includes('rinse') || s.includes('drain') || s.includes('wash') || s.includes('soak')) {
    return 'பொருட்களை நன்றாக கழுவி, தண்ணீரை வடித்துவிட்டு தயாராக எடுத்து வைக்கவும்.';
  }
  if (s.includes('cut') || s.includes('chop') || s.includes('slice') || s.includes('prep') || s.includes('crumble')) {
    return 'பொருட்களை சமமான சிறிய துண்டுகளாக நறுக்கி சமையலுக்கு தயாராக வைக்கவும்.';
  }
  return 'அனைத்து பொருட்களையும் மிதமான தீயில் நன்கு சமைத்து, சுவை பார்த்து சூடாகப் பரிமாறவும்.';
}

function friendlySentenceTanglish(text: string): string {
  const s = text.toLowerCase();
  if (s.includes('turn off') || s.includes('switch off')) {
    return 'Stove off pannitu, medhuva kilarittu sooda serve pannunga.';
  }
  if (s.includes('blend') || s.includes('grind') || s.includes('puree')) {
    return 'Ellathaiyum mixie la pottu, konjam thanni serthu smooth ah araichu eduthukonga.';
  }
  if (s.includes('pressure cook') || s.includes('whistle')) {
    return 'Cooker la pottu thevaiyana thanni oothi, nalla soft ah vegura varai cook pannunga.';
  }
  if (s.includes('boil') && (s.includes('egg') || s.includes('potato'))) {
    return 'Thanni la nalla vega vachu, thol urichu ready ah eduthu vainga.';
  }
  if (s.includes('dry-roast') || s.includes('dry roast') || (s.includes('roast') && !s.includes('chicken'))) {
    return 'Ennai illama low flame la nalla vaasanai vara varai varuthu thaniya vainga.';
  }
  if (s.includes('marinate') || s.includes('coat')) {
    return 'Masala & uppu serthu nalla mix panni 5 nimisham oora vainga.';
  }
  if (s.includes('melt butter') || s.includes('heat oil') || s.includes('heat ghee')) {
    if (s.includes('mustard')) {
      return 'Pan la ennai soodu panni, kadugu vedichadhum matha porutkalai serthu vadhakkunga.';
    }
    if (s.includes('cumin')) {
      return 'Pan la ennai illa nei soodu panni, jeeragam porinjadhum cut panna porutkalai vadhakkunga.';
    }
    return 'Pan la ennai illa butter soodu panni, medium flame la ponniram aagura varai vadhakkunga.';
  }
  if (s.includes('sauté') || s.includes('saute') || s.includes('fry') || s.includes('caramelize')) {
    return 'Medium flame la nalla vaasanai & golden color vara varai vadhakkunga.';
  }
  if (s.includes('whisk') || s.includes('mash')) {
    return 'Oru bowl la ellam serthu katti illama nalla mix panni ready ah vainga.';
  }
  if (s.includes('pour') || s.includes('spread') || s.includes('dosa') || s.includes('tawa') || s.includes('pancake')) {
    return 'Soodana tawa la konjam ennai thadavi, rendu pakkamum golden ah suttutu edunga.';
  }
  if (s.includes('simmer') || s.includes('cover') || s.includes('steam')) {
    return 'Moodi pottu low flame la nalla vegura varai medhuva kodhikka vidunga.';
  }
  if (s.includes('garnish') || s.includes('serve') || s.includes('devour') || s.includes('top with')) {
    return 'Uppu, kaaram check panni, mela kothamalli thoovi sooda serve pannunga!';
  }
  if (s.includes('fold in') || s.includes('toss') || s.includes('mix in') || s.includes('stir in')) {
    return 'Ella porutkalaiyum serthu masala nalla padura varai medhuva kilarunga.';
  }
  if (s.includes('rinse') || s.includes('drain') || s.includes('wash') || s.includes('soak')) {
    return 'Porutkalai nalla kazhuvi, thanni vadichittu ready ah eduthu vainga.';
  }
  if (s.includes('cut') || s.includes('chop') || s.includes('slice') || s.includes('prep') || s.includes('crumble')) {
    return 'Porutkalai chinna chinna piece ah cut panni samaikka ready ah vainga.';
  }
  return 'Ella porutkalaiyum medium flame la nalla cook panni, taste paathu sooda serve pannunga.';
}

export function getStepText(step: RecipeStep, lang: AppLanguage): string {
  if (lang === 'ta') return step.textTa ?? friendlySentenceTa(step.text);
  if (lang === 'tanglish') return step.textTanglish ?? friendlySentenceTanglish(step.text);
  return step.text;
}

export function getStepTip(step: RecipeStep, lang: AppLanguage): string | undefined {
  if (!step.tip) return undefined;
  if (lang === 'ta') return step.tipTa ?? friendlySentenceTa(step.tip);
  if (lang === 'tanglish') return step.tipTanglish ?? friendlySentenceTanglish(step.tip);
  return step.tip;
}

export function getTimerLabel(step: RecipeStep, lang: AppLanguage): string {
  if (lang === 'ta') return step.timerLabelTa ?? 'டைமர் தொடங்கு';
  if (lang === 'tanglish') return step.timerLabelTanglish ?? 'Timer start';
  return step.timerLabel ?? 'Start timer';
}
