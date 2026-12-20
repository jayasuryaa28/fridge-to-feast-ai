import type { RecipeStep } from '../types/recipe';

export interface StepBuilderInput {
  styleEn: string;
  styleTa: string;
  styleTl: string;
  starEn: string;
  starTa: string;
  starTl: string;
  spiceEn: string;
  formatId: string;
  formatEn: string;
  formatTa: string;
  formatTl: string;
  mainTimerSec: number;
  mainTimerEn: string;
  mainTimerTa: string;
  mainTimerTl: string;
  isNonVeg: boolean;
  isEgg: boolean;
}

/**
 * Truly cuisine- and format-aware step-by-step culinary guide engine.
 * Gives exact minute-by-minute order, real ingredients for that dish type
 * (no Indian turmeric/tomato instructions inside Japanese Ramen or Italian Pasta!),
 * visual doneness cues, and pure English / தமிழ் / Tanglish wording.
 */
export function buildClearSteps(inp: StepBuilderInput): RecipeStep[] {
  const {
    styleEn,
    styleTa,
    styleTl,
    starEn,
    starTa,
    starTl,
    spiceEn,
    formatId,
    mainTimerSec,
    mainTimerEn,
    mainTimerTa,
    mainTimerTl,
    isNonVeg,
    isEgg,
  } = inp;

  const mainMins = Math.max(2, Math.round(mainTimerSec / 60));
  const spiceLabel = spiceEn.replace(/_/g, ' ');

  const isColdNoCook = ['salad', 'chaat-bowl', 'mezze-bowl'].includes(formatId);
  const isAsianWok = ['stir-fry', 'fried-rice', 'noodle-bowl', 'chow-mein', 'kung-pao', 'sweet-sour', 'chili-garlic', 'manchurian', 'teriyaki', 'pad-thai', 'bibimbap', 'rice-bowl', 'glaze-bites', 'sambal'].includes(formatId);
  const isPastaOrRisotto = ['pasta', 'arrabbiata', 'alfredo', 'risotto', 'gratin'].includes(formatId);
  const isSoupOrBroth = ['soup', 'miso-broth', 'pho', 'ramen'].includes(formatId);
  const isCoconutCurry = ['thai-curry', 'stew', 'kootu'].includes(formatId);
  const isRawRicePot = ['pulao', 'biryani', 'paella', 'pilaf'].includes(formatId);
  const isWrapOrToast = ['wrap', 'toast', 'sandwich', 'flatbread', 'quesadilla', 'taco', 'nacho-cup'].includes(formatId);
  const isCrispFry = ['varuval', 'pepper-fry', 'tikki', 'croquette', 'tempura', 'katsu-bowl', 'hash', 'roast', 'kebab', 'skillet', 'fajita'].includes(formatId);
  const isRiceMix = ['sadam', 'burrito'].includes(formatId);

  // 1) COLD SALAD / CHAAT / MEZZE
  if (isColdNoCook) {
    return [
      {
        text: `FIRST (0 min): Wash ${starEn.toLowerCase()} thoroughly and drain ALL water using a strainer so your bowl never gets watery.`,
        textTa: `முதலில் (0 நிமி): ${starTa} நன்றாக கழுவி, தண்ணீர் கொஞ்சம் கூட இல்லாமல் வடித்து வைக்கவும்.`,
        textTanglish: `FIRST (0 min): ${starTl} nalla kazhuvi, thanni full ah vadichittu dry ah vainga.`,
      },
      {
        text: isEgg
          ? `NEXT (Boil 9 mins): Boil eggs for 9 minutes, cool in tap water, peel cleanly, and cut into quarters.`
          : isNonVeg
            ? `NEXT (Cook 5 mins): Pan-sear ${starEn.toLowerCase()} with a pinch of salt and black pepper until fully cooked through, then cool 3 minutes.`
            : `NEXT (Prep 3 mins): If ${starEn.toLowerCase()} feels raw or hard, steam or boil it lightly for 3 minutes, then drain and cool.`,
        textTa: isEgg
          ? `அடுத்து (9 நிமி): முட்டையை 9 நிமிடம் நன்கு வேகவைத்து, ஆறவிட்டு தோல் உரித்து 4 துண்டுகளாக நறுக்கவும்.`
          : isNonVeg
            ? `அடுத்து (5 நிமி): ${starTa} உப்பு, மிளகு சேர்த்து நன்கு வேகும் வரை வதக்கி 3 நிமிடம் ஆறவிடவும்.`
            : `அடுத்து (3 நிமி): ${starTa} கடினமாக இருந்தால் 3 நிமிடம் லேசாக வேகவைத்து தண்ணீரை வடித்து ஆறவிடவும்.`,
        textTanglish: isEgg
          ? `NEXT (9 mins): Muttaiyai 9 mins boil panni, aara vachu thol urichu 4 piece ah cut pannunga.`
          : isNonVeg
            ? `NEXT (5 mins): ${starTl} uppu, milagu pottu nalla vegura varai pan la cook panni 3 mins aara vidunga.`
            : `NEXT (3 mins): ${starTl} hard ah irundha 3 mins steam illa boil panni vadichu aara vidunga.`,
        timerSeconds: isEgg ? 540 : isNonVeg ? 300 : 180,
        timerLabel: isEgg ? 'Boil eggs 9 min' : isNonVeg ? 'Sear 5 min' : 'Soften 3 min',
        timerLabelTa: isEgg ? 'முட்டை 9 நிமி' : isNonVeg ? '5 நிமி வதக்கவும்' : '3 நிமி வேகவைக்கவும்',
        timerLabelTanglish: isEgg ? 'Muttai 9 min' : isNonVeg ? '5 min sear' : '3 min boil',
      },
      {
        text: `NEXT (After 1 min): Finely chop onion, tomato, cucumber, and fresh herbs into neat bite-size cubes.`,
        textTa: `அடுத்து (1 நிமி கழித்து): வெங்காயம், தக்காளி, வெள்ளரிக்காய், கொத்தமல்லியை ஒரே மாதிரி சிறிய துண்டுகளாக நறுக்கவும்.`,
        textTanglish: `NEXT (1 min aprm): Vengayam, thakkali, vellarikkai & kothamalli ellam chinna equal piece ah cut pannunga.`,
      },
      {
        text: `NEXT: Place ${starEn.toLowerCase()} and all chopped veggies inside a wide mixing bowl.`,
        textTa: `அடுத்து: ஒரு பெரிய கிண்ணத்தில் ${starTa} மற்றும் நறுக்கிய காய்களை ஒன்றாகச் சேர்க்கவும்.`,
        textTanglish: `NEXT: Oru periya bowl la ${starTl} + cut panna veggies ellam podunga.`,
      },
      {
        text: `THEN: Sprinkle salt, black pepper, and ${spiceLabel} evenly across the bowl.`,
        textTa: `பிறகு: உப்பு, மிளகுத்தூள் மற்றும் ${styleTa} சுவைப் பொடியை எல்லா இடத்திலும் சமமாகத் தூவவும்.`,
        textTanglish: `THEN: Uppu, milagu thool & ${styleTl} masala podiyai mela equal ah thoovunga.`,
      },
      {
        text: `FINALLY (Right before eating): Squeeze fresh lemon juice, toss gently from bottom to top, taste once, and serve crunchy!`,
        textTa: `கடைசியாக: சாப்பிடும் முன் எலுமிச்சை சாறு பிழிந்து மெதுவாக கிளறி, உப்பு சரிபார்த்து உடனே பரிமாறவும்!`,
        textTanglish: `FINALLY: Saapidradhuku munnadi fresh lemon juice pizhinju, medhuva mix panni taste paathu crunchy ah serve pannunga!`,
      },
    ];
  }

  // 2) ASIAN WOK / STIR-FRY / FRIED RICE / NOODLES (no turmeric/tomato errors!)
  if (isAsianWok) {
    return [
      {
        text: `PREP FIRST (0 min): Cut ${starEn.toLowerCase()}, onion, and capsicum/cabbage into thin even pieces. Keep minced garlic, soy sauce, and ${spiceLabel} right next to your stove — wok cooking moves fast!`,
        textTa: `முதலில் தயார் (0 நிமி): ${starTa}, வெங்காயம், முட்டைக்கோஸ்/குடைமிளகாயை மெல்லிய துண்டுகளாக நறுக்கவும். பூண்டு, சோயா சாஸ் மற்றும் மசாலாவை அடுப்பின் அருகில் தயாராக வைக்கவும் — வோக் சமையல் மிக வேகமாக நடக்கும்!`,
        textTanglish: `FIRST PREP (0 min): ${starTl}, vengayam, cabbage/capsicum melliya piece ah cut pannunga. Poondu, soy sauce & ${spiceLabel} stove pakkathula ready ah vainga — wok cooking romba fast ah pogum!`,
      },
      {
        text: `START (00:00 — High flame): Heat oil in a wok or wide pan. Wait 30 seconds until very hot.`,
        textTa: `தொடக்கம் (00:00 — அதிக தீ): அகலமான வாணலி அல்லது வோக்கில் எண்ணெய் ஊற்றி 30 விநாடி நன்கு சூடாக்கவும்.`,
        textTanglish: `START (00:00 — High flame): Wok illa agalamana pan la ennai oothi 30 seconds nalla soodu pannunga.`,
        timerSeconds: 30,
        timerLabel: 'Heat wok 30s',
        timerLabelTa: '30 விநாடி சூடாக்கவும்',
        timerLabelTanglish: '30 sec soodu',
      },
      {
        text: `NEXT (After 30 sec): Drop minced garlic & ginger FIRST. Toss fast for 30 seconds until fragrant (do NOT let it burn black!).`,
        textTa: `அடுத்து (30 விநாடி கழித்து): முதலில் நறுக்கிய பூண்டு & இஞ்சியை போட்டு, கருகாமல் 30 விநாடி நல்ல மணம் வரும் வரை வதக்கவும்.`,
        textTanglish: `NEXT (30 sec aprm): First poondu & inji podunga. Karugama 30 seconds fast ah toss pannunga.`,
        timerSeconds: 30,
        timerLabel: '30s garlic',
        timerLabelTa: '30 விநாடி பூண்டு',
        timerLabelTanglish: '30 sec garlic',
      },
      {
        text: `NEXT (After 30 sec): Now add ${starEn.toLowerCase()} and toss on medium-high flame for ${mainMins} minutes until cooked through with lightly browned edges.`,
        textTa: `அடுத்து: இப்போது ${starTa} சேர்த்து, மிதமான-அதிக தீயில் ${mainMins} நிமிடம் பொன்னிறமாகும் வரை நன்கு வதக்கவும்.`,
        textTanglish: `NEXT: Ippo ${starTl} pottu medium-high flame la ${mainMins} mins golden edges vara varai nalla fry pannunga.`,
        timerSeconds: mainTimerSec,
        timerLabel: mainTimerEn,
        timerLabelTa: mainTimerTa,
        timerLabelTanglish: mainTimerTl,
      },
      {
        text: `NEXT (After ${mainMins} mins): Add sliced onion & crisp veggies. Toss fast for 90 seconds so veggies stay crunchy, NOT soggy.`,
        textTa: `அடுத்து (${mainMins} நிமி கழித்து): வெங்காயம் மற்றும் காய்கறிகளை சேர்த்து, மொறுமொறுப்பு போகாமல் 90 விநாடி வேகமாக வதக்கவும்.`,
        textTanglish: `NEXT (${mainMins} mins aprm): Vengayam & veggies pottu crunchy ah irukka 90 seconds fast ah toss pannunga.`,
        timerSeconds: 90,
        timerLabel: '90s veggies',
        timerLabelTa: '90 விநாடி காய்',
        timerLabelTanglish: '90 sec veggies',
      },
      {
        text: `NEXT (Pour sauce!): Lower flame slightly, then add soy sauce, ${spiceLabel}, a pinch of salt (remember soy sauce is already salty!), and black pepper.`,
        textTa: `அடுத்து (சாஸ் சேர்க்கவும்): தீயை சற்று குறைத்து சோயா சாஸ், ${styleTa} சுவைப் பொருள், சிறிது உப்பு (சோயா சாஸில் உப்பு இருக்கும்!) மற்றும் மிளகுத்தூள் சேர்க்கவும்.`,
        textTanglish: `NEXT (Sauce podunga!): Flame konjam low panni soy sauce, ${styleTl} masala, konjam uppu (soy sauce la already uppu irukkum!) & milagu thool serunga.`,
      },
      {
        text: formatId.includes('rice') || formatId === 'bibimbap'
          ? `NEXT: Dump in cooled, fluffy cooked rice. Toss briskly on HIGH flame for 2 minutes until every grain shines smoky.`
          : formatId.includes('noodle') || formatId === 'chow-mein' || formatId === 'pad-thai'
            ? `NEXT: Add boiled, drained noodles + 2 tbsp hot water. Toss fast for 90 seconds until glossy sauce coats every strand.`
            : `NEXT: Stir briskly on high heat for 60 seconds until glossy glaze coats every piece evenly.`,
        textTa: formatId.includes('rice') || formatId === 'bibimbap'
          ? `அடுத்து: ஆறிய உதிரியான சாதத்தை சேர்த்து, அதிக தீயில் 2 நிமிடம் நல்ல புகை மணம் வரும் வரை வேகமாக கிளறவும்.`
          : formatId.includes('noodle') || formatId === 'chow-mein' || formatId === 'pad-thai'
            ? `அடுத்து: வேகவைத்த நூடுல்ஸ் + 2 ஸ்பூன் சுடுதண்ணீர் சேர்த்து, சாஸ் எல்லா இடத்திலும் ஒட்டும் வரை 90 விநாடி கிளறவும்.`
            : `அடுத்து: சாஸ் எல்லா துண்டுகளிலும் பளபளப்பாக ஒட்டும் வரை அதிக தீயில் 1 நிமிடம் வேகமாக கிளறவும்.`,
        textTanglish: formatId.includes('rice') || formatId === 'bibimbap'
          ? `NEXT: Aarina udhiri saadham pottu high flame la 2 mins smoky ah toss pannunga.`
          : formatId.includes('noodle') || formatId === 'chow-mein' || formatId === 'pad-thai'
            ? `NEXT: Boil panna noodles + 2 tbsp hot water pottu 90 seconds glossy ah toss pannunga.`
            : `NEXT: High flame la 1 min gloss coat aagura varai fast ah mix pannunga.`,
        timerSeconds: 120,
        timerLabel: 'Final wok toss',
        timerLabelTa: 'இறுதி வதக்கல்',
        timerLabelTanglish: 'Final toss',
      },
      {
        text: `FINALLY (Off-heat): Turn off stove, taste once for salt, top with sesame seeds or fresh coriander, and serve steaming hot!`,
        textTa: `கடைசியாக: அடுப்பை அணைத்து, உப்பு சரிபார்த்து, மேலே எள் அல்லது கொத்தமல்லி தூவி சூடாகப் பரிமாறவும்!`,
        textTanglish: `FINALLY: Stove off pannitu, uppu check panni, ellu illa kothamalli thoovi sooda serve pannunga!`,
      },
    ];
  }

  // 3) PASTA / RISOTTO / GRATIN (authentic Italian/European flow!)
  if (isPastaOrRisotto) {
    return [
      {
        text: `PREP FIRST (0 min): Cut ${starEn.toLowerCase()} into neat pieces and mince garlic finely. Keep butter, milk/cheese, oregano, and salt ready.`,
        textTa: `முதலில் தயார் (0 நிமி): ${starTa} சிறிய துண்டுகளாகவும், பூண்டை பொடியாகவும் நறுக்கவும். வெண்ணெய், பால்/சீஸ், ஒரிகானோ, உப்பு தயாராக வைக்கவும்.`,
        textTanglish: `FIRST PREP (0 min): ${starTl} chinna piece ah cut pannunga, poondu podiya narukkunga. Butter, paal/cheese, oregano & uppu ready ah vainga.`,
      },
      {
        text: `START (Boil 8 mins): Boil pasta in plenty of salted water until tender with a slight bite (al dente). Save ½ cup of that hot pasta water before draining!`,
        textTa: `தொடக்கம் (8 நிமி வேகவைக்கவும்): உப்பு சேர்த்த தண்ணீரில் பாஸ்தாவை 8 நிமிடம் வேகவைக்கவும். வடிக்கும் முன் ½ கப் சூடான பாஸ்தா தண்ணீரை தனியாக எடுத்து வைக்கவும் — இதுதான் சாஸை கிரீமியாக மாற்றும்!`,
        textTanglish: `START (8 mins boil): Uppu potta thanni la pasta va 8 mins boil pannunga. Drain panradhuku munnadi ½ cup hot pasta water save panni vainga — sauce silky aaga adhu romba mukkiyam!`,
        timerSeconds: 480,
        timerLabel: 'Boil 8 min',
        timerLabelTa: '8 நிமி வேகவைக்கவும்',
        timerLabelTanglish: '8 min boil',
      },
      {
        text: `NEXT (Medium-low flame): Melt butter in a clean wide pan. Add minced garlic and stir 45 seconds until fragrant (never brown!).`,
        textTa: `அடுத்து (குறைந்த தீ): வாணலியில் வெண்ணெய் உருக்கி, பூண்டு சேர்த்து கருகாமல் 45 விநாடி நல்ல மணம் வரும் வரை வதக்கவும்.`,
        textTanglish: `NEXT (Low-medium flame): Pan la butter urukki, poondu pottu karugama 45 seconds vaasanai vara varai vadhakkunga.`,
        timerSeconds: 45,
        timerLabel: '45s garlic butter',
        timerLabelTa: '45 விநாடி பூண்டு',
        timerLabelTanglish: '45 sec garlic',
      },
      {
        text: `NEXT: Add ${starEn.toLowerCase()} with a pinch of salt and black pepper. Cook ${mainMins} minutes until golden and tender.`,
        textTa: `அடுத்து: ${starTa}, சிறிது உப்பு & மிளகுத்தூள் சேர்த்து ${mainMins} நிமிடம் பொன்னிறமாக வேகவைக்கவும்.`,
        textTanglish: `NEXT: ${starTl}, konjam uppu & milagu thool serthu ${mainMins} mins golden & soft ah cook pannunga.`,
        timerSeconds: mainTimerSec,
        timerLabel: mainTimerEn,
        timerLabelTa: mainTimerTa,
        timerLabelTanglish: mainTimerTl,
      },
      {
        text: formatId === 'arrabbiata'
          ? `NEXT (Make red sauce): Pour chopped tomato + chili flakes/powder. Lower flame and simmer 4 minutes until rich and thick.`
          : `NEXT (Make creamy sauce): Lower flame, pour milk/saved pasta water, and simmer gently 2 minutes until slightly thickened.`,
        textTa: formatId === 'arrabbiata'
          ? `அடுத்து (சிவப்பு சாஸ்): நறுக்கிய தக்காளி + மிளகாய் தூள் சேர்த்து குறைந்த தீயில் 4 நிமிடம் கெட்டியாகும் வரை கொதிக்கவிடவும்.`
          : `அடுத்து (கிரீமி சாஸ்): தீயை குறைத்து பால் மற்றும் சேமித்த பாஸ்தா தண்ணீர் ஊற்றி 2 நிமிடம் மெதுவாக கொதிக்கவிடவும்.`,
        textTanglish: formatId === 'arrabbiata'
          ? `NEXT (Red sauce): Thakkali + chili powder pottu low flame la 4 mins thick ah simmer pannunga.`
          : `NEXT (Creamy sauce): Flame low panni paal + saved pasta water oothi 2 mins thicken aagura varai simmer pannunga.`,
        timerSeconds: 180,
        timerLabel: 'Simmer sauce',
        timerLabelTa: 'சாஸ் கொதிக்கவிடு',
        timerLabelTanglish: 'Sauce simmer',
      },
      {
        text: `NEXT: Toss drained pasta + cheese + oregano straight into the warm sauce. Stir gently 60 seconds until silky and glossy.`,
        textTa: `அடுத்து: வடித்த பாஸ்தா + சீஸ் + ஒரிகானோ சேர்த்து 1 நிமிடம் மெதுவாக கிளறினால் சீஸ் உருகி கிரீமியாக மாறும்!`,
        textTanglish: `NEXT: Drain panna pasta + cheese + oregano pottu 1 min medhuva kilarunga — cheese urugi silky ah varum!`,
        timerSeconds: 60,
        timerLabel: '1 min cheese toss',
        timerLabelTa: '1 நிமி சீஸ் கலக்கவும்',
        timerLabelTanglish: '1 min cheese',
      },
      {
        text: `FINALLY (Off-heat): Taste for salt & pepper, turn off stove, and serve warm right away!`,
        textTa: `கடைசியாக: உப்பு, மிளகு சரிபார்த்து அடுப்பை அணைத்து சூடாகப் பரிமாறவும்!`,
        textTanglish: `FINALLY: Uppu, milagu check panni stove off pannitu sooda serve pannunga!`,
      },
    ];
  }

  // 4) SOUP / RAMEN / PHO / BROTH
  if (isSoupOrBroth) {
    return [
      {
        text: `PREP FIRST (0 min): Wash and thinly slice ${starEn.toLowerCase()}, garlic, and ginger. Keep noodles (if using), soy sauce, salt, and pepper ready.`,
        textTa: `முதலில் தயார் (0 நிமி): ${starTa}, பூண்டு மற்றும் இஞ்சியை மெல்லியதாக நறுக்கி வைக்கவும். நூடுல்ஸ், சோயா சாஸ், உப்பு, மிளகு தயாராக வைக்கவும்.`,
        textTanglish: `FIRST PREP (0 min): ${starTl}, poondu & inji melliya cut pannunga. Noodles, soy sauce, uppu & milagu ready ah vainga.`,
      },
      {
        text: `START (1 min — Medium flame): Heat 1 tsp oil in a pot. Sauté garlic & ginger 1 minute until aromatic (do not brown).`,
        textTa: `தொடக்கம் (1 நிமி): பாத்திரத்தில் 1 ஸ்பூன் எண்ணெய் ஊற்றி பூண்டு, இஞ்சியை கருகாமல் 1 நிமிடம் வதக்கவும்.`,
        textTanglish: `START (1 min): Pot la 1 tsp ennai oothi poondu & inji karugama 1 min vadhakkunga.`,
        timerSeconds: 60,
        timerLabel: '1 min aromatics',
        timerLabelTa: '1 நிமி வதக்கவும்',
        timerLabelTanglish: '1 min vadhakku',
      },
      {
        text: `NEXT: Pour in water/broth + soy sauce/salt. Bring to a rolling boil on medium-high flame.`,
        textTa: `அடுத்து: தேவையான தண்ணீர் + சோயா சாஸ்/உப்பு சேர்த்து நன்கு கொதிக்க விடவும்.`,
        textTanglish: `NEXT: Thevaiyana thanni + soy sauce/uppu oothi nalla kodhikka vidunga.`,
        timerSeconds: 180,
        timerLabel: 'Boil broth 3 min',
        timerLabelTa: '3 நிமி கொதிக்கவிடு',
        timerLabelTanglish: '3 min boil',
      },
      {
        text: `NEXT (After boiling): Drop in ${starEn.toLowerCase()} and simmer ${mainMins} minutes on low flame until fully tender and flavorful.`,
        textTa: `அடுத்து (கொதித்ததும்): ${starTa} சேர்த்து குறைந்த தீயில் ${mainMins} நிமிடம் நன்கு வேகும் வரை கொதிக்கவிடவும்.`,
        textTanglish: `NEXT (Kodhichadhum): ${starTl} pottu low flame la ${mainMins} mins nalla vegura varai simmer pannunga.`,
        timerSeconds: mainTimerSec,
        timerLabel: mainTimerEn,
        timerLabelTa: mainTimerTa,
        timerLabelTanglish: mainTimerTl,
      },
      {
        text: `NEXT: Add noodles (if part of this dish) and cook 3 minutes until soft and bouncy.`,
        textTa: `அடுத்து: நூடுல்ஸ் இருந்தால் இப்போது சேர்த்து 3 நிமிடம் மென்மையாகும் வரை வேகவைக்கவும்.`,
        textTanglish: `NEXT: Noodles irundha ippo pottu 3 mins soft aagura varai boil pannunga.`,
        timerSeconds: 180,
        timerLabel: '3 min noodles',
        timerLabelTa: '3 நிமி நூடுல்ஸ்',
        timerLabelTanglish: '3 min noodles',
      },
      {
        text: `FINALLY (Off-heat): Turn off stove, sprinkle black pepper and fresh coriander/mint, taste once, and sip piping hot!`,
        textTa: `கடைசியாக: அடுப்பை அணைத்து, மிளகுத்தூள் மற்றும் கொத்தமல்லி/புதினா தூவி, உப்பு சரிபார்த்து சூடாகப் பருகவும்!`,
        textTanglish: `FINALLY: Stove off panni, milagu thool & kothamalli/pudina thoovi, taste paathu sooda kudinga!`,
      },
    ];
  }

  // 5) THAI / KERALA COCONUT CURRY & STEW (never boil coconut milk hard!)
  if (isCoconutCurry) {
    return [
      {
        text: `PREP FIRST (0 min): Cut ${starEn.toLowerCase()} into even pieces, slice onion, and keep ginger, garlic, and coconut milk ready.`,
        textTa: `முதலில் தயார் (0 நிமி): ${starTa} துண்டுகளாகவும், வெங்காயத்தை நீளமாகவும் நறுக்கவும். இஞ்சி, பூண்டு, தேங்காய்ப்பால் தயாராக வைக்கவும்.`,
        textTanglish: `FIRST PREP (0 min): ${starTl} & vengayam cut panni, inji, poondu & thengai paal ready ah vainga.`,
      },
      {
        text: `START (1 min — Medium flame): Heat oil in a pan. Sauté garlic, ginger & onion for 2 minutes until soft (keep pale golden, not dark).`,
        textTa: `தொடக்கம் (2 நிமி): வாணலியில் எண்ணெய் சூடாக்கி இஞ்சி, பூண்டு, வெங்காயத்தை 2 நிமிடம் மென்மையாகும் வரை வதக்கவும்.`,
        textTanglish: `START (2 mins): Pan la ennai soodu panni inji, poondu, vengayam 2 mins soft ah vadhakkunga.`,
        timerSeconds: 120,
        timerLabel: '2 min aromatics',
        timerLabelTa: '2 நிமி வதக்கவும்',
        timerLabelTanglish: '2 min vadhakku',
      },
      {
        text: `NEXT: Add ${starEn.toLowerCase()} with a splash of water and salt. Cover and cook ${mainMins} minutes until tender.`,
        textTa: `அடுத்து: ${starTa}, சிறிது தண்ணீர் மற்றும் உப்பு சேர்த்து மூடி ${mainMins} நிமிடம் நன்கு வேகவைக்கவும்.`,
        textTanglish: `NEXT: ${starTl}, konjam thanni & uppu serthu moodi vachu ${mainMins} mins soft ah cook pannunga.`,
        timerSeconds: mainTimerSec,
        timerLabel: mainTimerEn,
        timerLabelTa: mainTimerTa,
        timerLabelTanglish: mainTimerTl,
      },
      {
        text: `NEXT (IMPORTANT — LOW FLAME!): Lower heat FIRST, then pour in coconut milk. Warm gently 2–3 minutes — NEVER boil hard or coconut milk will split!`,
        textTa: `அடுத்து (முக்கியம் — குறைந்த தீ!): தீயை முதலில் குறைத்து, தேங்காய்ப்பால் ஊற்றவும். 2–3 நிமிடம் லேசாக சூடாக்கவும் — அதிகமாக கொதிக்க விட்டால் பால் திரிந்துவிடும்!`,
        textTanglish: `NEXT (IMPORTANT — LOW FLAME!): First flame LOW panni thengai paal oothunga. 2–3 mins light ah warm pannunga — hard boil panna thengai paal thirinjudum!`,
        timerSeconds: 150,
        timerLabel: 'Gentle 2.5 min',
        timerLabelTa: '2½ நிமி மிதமான சூடு',
        timerLabelTanglish: '2.5 min gentle',
      },
      {
        text: `FINALLY (Off-heat): Turn off stove, add fresh curry leaves/mint and a drop of lemon if desired, and serve hot with rice or appam!`,
        textTa: `கடைசியாக: அடுப்பை அணைத்து, கறிவேப்பிலை/புதினா சேர்த்து, சூடான சாதம் அல்லது ஆப்பத்துடன் பரிமாறவும்!`,
        textTanglish: `FINALLY: Stove off panni, karuveppilai/pudina serthu, soodana sadham illa appam oda serve pannunga!`,
      },
    ];
  }

  // 6) CLASSIC INDIAN / REGIONAL / UNIVERSAL STEP-BY-STEP (minute-by-minute exact order!)
  const steps: RecipeStep[] = [
    {
      text: isEgg
        ? `PREP FIRST (0 min): Keep eggs, chopped onion, tomato, and measured spices (${spiceLabel}) on a plate beside the stove.`
        : `PREP FIRST (0 min): Wash & cut ${starEn.toLowerCase()} into even small pieces. Keep chopped onion, garlic, tomato, and spices (${spiceLabel}) ready beside the stove.`,
      textTa: isEgg
        ? `முதலில் தயார் (0 நிமி): முட்டை, நறுக்கிய வெங்காயம், தக்காளி மற்றும் மசாலாப் பொடிகளை அடுப்பின் அருகில் தயாராக வைக்கவும்.`
        : `முதலில் தயார் (0 நிமி): ${starTa} நன்றாக கழுவி சிறிய துண்டுகளாக நறுக்கவும். வெங்காயம், பூண்டு, தக்காளி, மசாலாக்களை அடுப்பின் அருகில் தயாராக வைக்கவும்.`,
      textTanglish: isEgg
        ? `FIRST PREP (0 min): Muttai, cut panna vengayam, thakkali & masala powders stove pakkathula ready ah vainga.`
        : `FIRST PREP (0 min): ${starTl} nalla kazhuvi chinna piece ah cut pannunga. Vengayam, poondu, thakkali & masala ready ah vainga.`,
    },
    {
      text: `START (00:00 — Medium flame): Put oil / butter / ghee into a wide pan. Wait 30 seconds until warm (no smoke).`,
      textTa: `தொடக்கம் (00:00 — மிதமான தீ): வாணலியில் எண்ணெய் / வெண்ணெய் / நெய் ஊற்றி, புகை வராமல் சூடாகும் வரை 30 விநாடி காத்திருக்கவும்.`,
      textTanglish: `START (00:00 — Medium flame): Pan la ennai / butter / nei oothi, pugai varama 30 seconds warm pannunga.`,
      timerSeconds: 30,
      timerLabel: 'Wait 30s',
      timerLabelTa: '30 விநாடி சூடாக்கவும்',
      timerLabelTanglish: '30 sec wait',
    },
    {
      text: `NEXT (After 30 sec): Drop garlic, ginger & whole spices FIRST. Stir 1 minute on medium-low flame until fragrant.`,
      textTa: `அடுத்து (30 விநாடி கழித்து): முதலில் பூண்டு, இஞ்சி மற்றும் தாளிப்பு பொருட்களை போட்டு 1 நிமிடம் நல்ல மணம் வரும் வரை வதக்கவும்.`,
      textTanglish: `NEXT (30 sec aprm): First poondu, inji & whole spices podunga. 1 min low-medium flame la nalla vaasanai vara varai vadhakkunga.`,
      timerSeconds: 60,
      timerLabel: '1 min aromatics',
      timerLabelTa: '1 நிமி வதக்கவும்',
      timerLabelTanglish: '1 min vadhakku',
    },
    {
      text: `NEXT (After 1 min): Now add chopped onion + 1 tiny pinch of salt. Stir 2 minutes until soft and glossy golden.`,
      textTa: `அடுத்து (1 நிமி கழித்து): இப்போது வெங்காயம் + ஒரு சிட்டிகை உப்பு போட்டு 2 நிமிடம் மென்மையாகி பொன்னிறமாகும் வரை வதக்கவும்.`,
      textTanglish: `NEXT (1 min aprm): Ippo vengayam + oru pinch uppu pottu 2 mins soft & golden color vara varai vadhakkunga.`,
      timerSeconds: 120,
      timerLabel: '2 min onion',
      timerLabelTa: '2 நிமி வெங்காயம்',
      timerLabelTanglish: '2 min vengayam',
    },
    {
      text: `NEXT (After 2 mins — LOW FLAME!): Lower heat FIRST, then put tomato, chili/turmeric powder & ${styleEn} spices (${spiceLabel}). Cook 2–3 mins until tomato turns soft.`,
      textTa: `அடுத்து (2 நிமி கழித்து — குறைந்த தீ!): முதலில் தீயை குறைத்து, தக்காளி, மிளகாய்/மஞ்சள் தூள் மற்றும் ${styleTa} மசாலா போட்டு 2–3 நிமிடம் குழையும் வரை வதக்கவும்.`,
      textTanglish: `NEXT (2 mins aprm — LOW FLAME!): First flame LOW pannunga. Aprm thakkali, milagai/manjal thool & ${styleTl} masala pottu 2–3 mins soft ah vadhakkunga.`,
      timerSeconds: 150,
      timerLabel: '2.5 min masala',
      timerLabelTa: '2½ நிமி மசாலா',
      timerLabelTanglish: '2.5 min masala',
      tip: 'Always lower flame before adding spice powders so masala never turns bitter.',
      tipTa: 'பொடி மசாலா போடும் முன் தீயை குறைத்தால் கசப்பு வராது.',
      tipTanglish: 'Powder masala podradhuku munnadi flame low panna kasappu varadhu.',
    },
    {
      text: isCrispFry
        ? `NEXT (After masala): Add ${starEn.toLowerCase()} and toss well. Cook UNCOVERED ${mainMins} minutes, flipping every 2 minutes, until crispy golden.`
        : `NEXT (After masala): Now add ${starEn.toLowerCase()}. Mix 1 minute, add 2–3 tbsp water if dry, COVER with lid, and cook ${mainMins} minutes until tender.`,
      textTa: isCrispFry
        ? `அடுத்து: ${starTa} சேர்த்து நன்கு பிரட்டி, மூடாமல் ${mainMins} நிமிடம் 2 நிமிடத்திற்கு ஒருமுறை திருப்பி மொறுமொறுப்பாக வறுக்கவும்.`
        : `அடுத்து: ${starTa} சேர்த்து 1 நிமிடம் கிளறி, வறண்டிருந்தால் 2–3 ஸ்பூன் தண்ணீர் தெளித்து, மூடி போட்டு ${mainMins} நிமிடம் வேகவைக்கவும்.`,
      textTanglish: isCrispFry
        ? `NEXT: ${starTl} pottu nalla mix panni, moodama ${mainMins} mins (2 mins ku oru thadava flip) crispy ah fry pannunga.`
        : `NEXT: ${starTl} pottu 1 min mix pannunga. Dry ah irundha 2–3 tbsp thanni thelichittu, moodi vachu ${mainMins} mins cook pannunga.`,
      timerSeconds: mainTimerSec,
      timerLabel: mainTimerEn,
      timerLabelTa: mainTimerTa,
      timerLabelTanglish: mainTimerTl,
    },
  ];

  if (isRiceMix) {
    steps.push({
      text: `NEXT (After ${mainMins} mins): Add cooled fluffy cooked rice. Toss gently from bottom up for 2 minutes.`,
      textTa: `அடுத்து (${mainMins} நிமி கழித்து): ஆறிய உதிரியான சாதத்தை சேர்த்து, உடையாமல் 2 நிமிடம் மெதுவாக கிளறவும்.`,
      textTanglish: `NEXT (${mainMins} mins aprm): Aarina udhiri saadham pottu, udaiyama 2 mins medhuva toss pannunga.`,
      timerSeconds: 120,
      timerLabel: '2 min rice toss',
      timerLabelTa: '2 நிமி சாதம்',
      timerLabelTanglish: '2 min rice toss',
    });
  } else if (isRawRicePot) {
    steps.push({
      text: `NEXT: Add rinsed raw rice + water (1 cup rice : 2 cups water). Cover tight on LOW heat until cooked, then REST 5 minutes covered!`,
      textTa: `அடுத்து: கழுவிய அரிசி + தண்ணீர் (1:2 அளவு) ஊற்றி மூடி குறைந்த தீயில் வேகவைத்து, அடுப்பை அணைத்த பின் 5 நிமிடம் திறக்காமல் வைக்கவும்!`,
      textTanglish: `NEXT: Kazhuvina arisi + thanni (1:2 ratio) oothi tightly moodi low flame la cook panni, off pannadhuku aprm 5 mins rest pannunga!`,
      timerSeconds: 300,
      timerLabel: 'Rest 5 min',
      timerLabelTa: '5 நிமி மூடி வைக்கவும்',
      timerLabelTanglish: '5 min rest',
    });
  } else if (isWrapOrToast) {
    steps.push({
      text: `NEXT: Spoon filling into bread/chapati and toast 2 minutes per side on a buttered tawa until crisp.`,
      textTa: `அடுத்து: மசாலாவை பிரெட்/சப்பாத்தியில் வைத்து, வெண்ணெய் தடவிய தவாவில் இருபுறமும் தலா 2 நிமிடம் பொன்னிறமாக சுடவும்.`,
      textTanglish: `NEXT: Stuffing ah bread/chapati la vachu, butter tawa la rendu pakkamum 2 mins golden crisp ah toast pannunga.`,
      timerSeconds: 120,
      timerLabel: '2 min toast',
      timerLabelTa: '2 நிமி டோஸ்ட்',
      timerLabelTanglish: '2 min toast',
    });
  }

  steps.push({
    text: isNonVeg
      ? `CHECK FIRST: Cut the biggest piece with a spoon — if soft and cooked inside (no pink center), you're ready! Otherwise cook 2 more minutes.`
      : `CHECK FIRST: Press one piece with a spoon — if tender, turn off stove! If still hard, splash 1 tbsp water and cook 2 more minutes.`,
    textTa: isNonVeg
      ? `சரிபார்க்கவும்: பெரிய துண்டை கரண்டியால் பிரித்துப் பார்க்கவும் — உள்ளேயும் நன்கு வெந்திருந்தால் போதும்! இல்லையெனில் 2 நிமிடம் மேலும் வேகவைக்கவும்.`
      : `சரிபார்க்கவும்: ஒரு துண்டை கரண்டியால் அழுத்திப் பார்க்கவும் — மென்மையாக இருந்தால் போதும்! இல்லையெனில் 2 நிமிடம் மேலும் வேகவைக்கவும்.`,
    textTanglish: isNonVeg
      ? `CHECK FIRST: Periya piece ah spoon la cut panni paarunga — ulleyum nalla vendhurundha ready! Illa na 2 mins moodi cook pannunga.`
      : `CHECK FIRST: Oru piece ah spoon la press panni paarunga — soft ah irundha ready! Hard ah irundha 1 tbsp thanni pottu 2 mins cook pannunga.`,
  });

  steps.push({
    text: `FINALLY (Off-heat): Turn off stove. Taste for salt, squeeze fresh lemon if desired, garnish with coriander, and serve hot!`,
    textTa: `கடைசியாக: அடுப்பை அணைக்கவும்! உப்பு சரிபார்த்து, விரும்பினால் எலுமிச்சை சாறு பிழிந்து, கொத்தமல்லி தூவி சூடாகப் பரிமாறவும்!`,
    textTanglish: `FINALLY (Stove off): Stove off pannunga! Uppu check panni, venum na lemon pizhinju, kothamalli thoovi sooda serve pannunga!`,
  });

  return steps;
}
