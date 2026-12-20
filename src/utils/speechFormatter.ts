import type { AppLanguage } from '../i18n/ui';

// Phonetic respelling fallback ONLY when a device lacks a native ta-IN voice for Tanglish
const TANGLISH_PHONETICS: [RegExp, string][] = [
  [/\bvengayam\b/gi, 'ven-gaa-yum'],
  [/\bvengayathoda\b/gi, 'ven-gaa-ya-tho-da'],
  [/\bthakkali\b/gi, 'thuk-kaa-lee'],
  [/\bpoondu\b/gi, 'poon-doo'],
  [/\binji\b/gi, 'in-jee'],
  [/\bkaruveppilai\b/gi, 'ka-roo-vep-pi-lai'],
  [/\bkothamalli\b/gi, 'ko-tha-mul-lee'],
  [/\bpudina\b/gi, 'poo-dhee-naa'],
  [/\bmilagai\b/gi, 'mee-la-gai'],
  [/\bmilagu\b/gi, 'mee-la-goo'],
  [/\bmanjal\b/gi, 'mun-jul'],
  [/\bjeeragam\b/gi, 'jee-ra-gum'],
  [/\bkadugu\b/gi, 'ka-doo-goo'],
  [/\bperungayam\b/gi, 'pe-roon-gaa-yum'],
  [/\bvadhakkunga\b/gi, 'va-dhuk-koon-ga'],
  [/\bkilarunga\b/gi, 'kee-la-roon-ga'],
  [/\bpannunga\b/gi, 'pun-noon-ga'],
  [/\bpannumbodhu\b/gi, 'pun-noom-bo-dhoo'],
  [/\bpannitu\b/gi, 'pun-nee-too'],
  [/\bvainga\b/gi, 'vai-en-ga'],
  [/\bpodunga\b/gi, 'po-doon-ga'],
  [/\boothunga\b/gi, 'oo-thoon-ga'],
  [/\bserunga\b/gi, 'se-roon-ga'],
  [/\bedunga\b/gi, 'e-doon-ga'],
  [/\bpaarunga\b/gi, 'paa-roon-ga'],
  [/\bennai\b/gi, 'en-nai'],
  [/\bthanni\b/gi, 'thun-nee'],
  [/\buppu\b/gi, 'oop-poo'],
  [/\bthayir\b/gi, 'thaa-yeer'],
  [/\bthengai\b/gi, 'then-gai'],
  [/\bsaadham\b/gi, 'saa-dhum'],
  [/\bsadam\b/gi, 'saa-dhum'],
  [/\barisi\b/gi, 'a-ree-see'],
  [/\bparuppu\b/gi, 'pa-roop-poo'],
  [/\bmuttai\b/gi, 'moot-tai'],
  [/\bnimisham\b/gi, 'nee-mee-shum'],
  [/\baprm\b/gi, 'apparam'],
  [/\bsooda\b/gi, 'soo-daa'],
  [/\bmedhuva\b/gi, 'me-dhoo-vaa'],
  [/\bkazhuvi\b/gi, 'ka-zhoo-vee'],
  [/\bvadichittu\b/gi, 'va-dee-cheet-too'],
  [/\bmoodi\b/gi, 'moo-dee'],
  [/\bvegura\b/gi, 've-goo-raa'],
  [/\bpizhinju\b/gi, 'pee-zheen-joo'],
  [/\bthoovi\b/gi, 'thoo-vee'],
  [/\bnalla\b/gi, 'nul-laa'],
  [/\bkonjam\b/gi, 'kon-jum'],
  [/\bvachukonga\b/gi, 'va-choo-kon-ga'],
  [/\beduthukonga\b/gi, 'e-dhoo-thoo-kon-ga'],
  [/\bcheck panni\b/gi, 'check pun-nee'],
  [/\bserve pannunga\b/gi, 'serve pun-noon-ga'],
  [/\bmix pannunga\b/gi, 'mix pun-noon-ga'],
  [/\bcook pannunga\b/gi, 'cook pun-noon-ga'],
];

function stripEmojisAndSymbols(text: string): string {
  return text
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/[•|·→—]/g, ', ')
    .replace(/&/g, ' and ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatForSpeech(text: string, lang: AppLanguage, hasNativeTamilVoice: boolean): string {
  let out = stripEmojisAndSymbols(text);

  // Remove awkward clock prefixes like "(00:00 — Medium flame)"
  out = out.replace(/\(00:00,?\s*/gi, '(');
  out = out.replace(/(\d+):(\d+)/g, '$1 minutes $2 seconds');
  out = out.replace(/½/g, lang === 'ta' ? 'அரை ' : 'half ');
  out = out.replace(/¼/g, lang === 'ta' ? 'கால் ' : 'quarter ');
  out = out.replace(/¾/g, lang === 'ta' ? 'முக்கால் ' : 'three quarter ');

  if (lang === 'ta') {
    out = out
      .replace(/நிமி\b/g, 'நிமிடம்')
      .replace(/விநாடி/g, 'விநாடிகள்')
      .replace(/\btbsp\b/gi, 'டேபிள்ஸ்பூன்')
      .replace(/\btsp\b/gi, 'டீஸ்பூன்')
      .replace(/\bmin(?:s)?\b/gi, 'நிமிடம்')
      .replace(/\bsec(?:s)?\b/gi, 'விநாடி')
      .replace(/\bLOW FLAME\b/gi, 'குறைந்த தீ')
      .replace(/\bMEDIUM flame\b/gi, 'மிதமான தீ')
      .replace(/\bHIGH flame\b/gi, 'அதிக தீ')
      .replace(/\(|\)/g, ', ');
  } else {
    out = out
      .replace(/\btbsp\b/gi, 'tablespoon')
      .replace(/\btsp\b/gi, 'teaspoon')
      .replace(/\bmins\b/gi, 'minutes')
      .replace(/\bmin\b/gi, 'minute')
      .replace(/\bsecs\b/gi, 'seconds')
      .replace(/\bsec\b/gi, 'second')
      .replace(/\bLOW FLAME\b/g, 'low flame')
      .replace(/\bUNCOVERED\b/g, 'uncovered')
      .replace(/\bCOVER\b/g, 'cover')
      .replace(/\bFIRST\b/g, 'First')
      .replace(/\bNEXT\b/g, 'Next')
      .replace(/\bTHEN\b/g, 'Then')
      .replace(/\bFINALLY\b/g, 'Finally')
      .replace(/\bCHECK FIRST\b/g, 'Check first')
      .replace(/\bPREP FIRST\b/g, 'Prep first')
      .replace(/\bSTART\b/g, 'Start')
      .replace(/\bIMPORTANT\b/g, 'Important')
      .replace(/\(|\)/g, ', ');

    if (lang === 'tanglish' && !hasNativeTamilVoice) {
      for (const [pat, rep] of TANGLISH_PHONETICS) {
        out = out.replace(pat, rep);
      }
    }
  }

  return out.replace(/,\s*,/g, ',').replace(/\s+/g, ' ').trim();
}

/**
 * Splits long instructions into short natural breath chunks so Web Speech
 * never cuts off mid-sentence or sounds rushed/robotic.
 */
export function splitIntoNaturalChunks(text: string): string[] {
  const raw = text
    .split(/(?<=[.!?।])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (raw.length === 0 && text.trim()) return [text.trim()];
  return raw;
}
