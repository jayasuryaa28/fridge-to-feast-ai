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
 * Produces 8–10 crystal-clear, beginner-proof, step-by-step cooking instructions
 * in English, pure Tamil (தமிழ்), and natural Tanglish with flame levels,
 * visual doneness cues, and exact timers.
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

  const isRiceMix = ['sadam', 'fried-rice', 'bibimbap', 'burrito'].includes(formatId);
  const isRawRicePot = ['pulao', 'biryani', 'paella', 'risotto', 'pilaf'].includes(formatId);
  const isNoodlesOrPasta = ['noodles', 'noodle-bowl', 'chow-mein', 'pad-thai', 'ramen', 'pho', 'pasta', 'arrabbiata', 'alfredo'].includes(formatId);
  const isColdNoCook = ['salad', 'chaat-bowl', 'mezze-bowl'].includes(formatId);
  const isWrapOrToast = ['wrap', 'toast', 'sandwich', 'flatbread', 'quesadilla', 'taco', 'nacho-cup'].includes(formatId);
  const isCrispFry = ['varuval', 'pepper-fry', 'tikki', 'croquette', 'tempura', 'katsu-bowl', 'manchurian'].includes(formatId);
  const isSoup = ['soup', 'miso-broth', 'pho', 'ramen'].includes(formatId);

  // Special clean flow for no-cook salads / chaat bowls
  if (isColdNoCook) {
    return [
      {
        text: `Wash ${starEn.toLowerCase()} thoroughly under clean water and pat dry with a cloth or strainer so the bowl never turns watery.`,
        textTa: `${starTa} நன்றாக கழுவி, தண்ணீர் இல்லாமல் வடித்து வைக்கவும். அப்போதுதான் சாலட் நீர்த்துப் போகாமல் நன்றாக இருக்கும்.`,
        textTanglish: `${starTl} nalla kazhuvi, thanni full ah vadichittu vainga. Appo dhaan bowl thanni vidama fresh ah irukkum.`,
      },
      {
        text: 'Finely chop onion, tomato, cucumber, and fresh herbs into small even bite-size pieces.',
        textTa: 'வெங்காயம், தக்காளி, வெள்ளரிக்காய் மற்றும் கொத்தமல்லியை ஒரே மாதிரியான சிறிய துண்டுகளாக நறுக்கிக் கொள்ளவும்.',
        textTanglish: 'Vengayam, thakkali, vellarikkai, kothamalli ellathaiyum chinna sama size piece ah cut pannikonga.',
      },
      {
        text: isEgg
          ? 'Boil eggs for 9 minutes, cool in tap water, peel cleanly, and cut into quarters.'
          : isNonVeg
            ? `Pan-sear ${starEn.toLowerCase()} with a pinch of salt and pepper until fully cooked, then let it cool for 3 minutes.`
            : `If ${starEn.toLowerCase()} is raw and hard, lightly steam or boil it for 3–4 minutes until tender-crisp, then drain well.`,
        textTa: isEgg
          ? 'முட்டையை 9 நிமிடம் நன்கு வேகவைத்து, சாதாரண தண்ணீரில் ஆறவிட்டு தோலை உரித்து 4 துண்டுகளாக நறுக்கவும்.'
          : isNonVeg
            ? `${starTa} உப்பு, மிளகு சேர்த்து நன்கு வேகும் வரை வதக்கி, 3 நிமிடம் ஆற விடவும்.`
            : `${starTa} சற்று கடினமாக இருந்தால் 3–4 நிமிடம் ஆவியில் அல்லது தண்ணீரில் லேசாக வேகவைத்து வடிக்கவும்.`,
        textTanglish: isEgg
          ? 'Muttaiyai 9 nimisham nalla vega vachu, thanni la aara vachu thol urichu 4 piece ah cut pannunga.'
          : isNonVeg
            ? `${starTl} uppu, milagu serthu nalla vegura varai pan la cook panni 3 nimisham aara vidunga.`
            : `${starTl} raw & hard ah irundha 3–4 nimisham steam illa boil panni nalla vadichukonga.`,
        timerSeconds: isEgg ? 540 : 180,
        timerLabel: isEgg ? 'Boil eggs' : 'Prep main item',
        timerLabelTa: isEgg ? 'முட்டை வேகவைக்கவும்' : 'லேசாக வேகவைக்கவும்',
        timerLabelTanglish: isEgg ? 'Muttai boil pannunga' : 'Soft ah boil pannunga',
      },
      {
        text: `Put ${starEn.toLowerCase()} and all chopped veggies into a big mixing bowl.`,
        textTa: `ஒரு பெரிய கிண்ணத்தில் ${starTa} மற்றும் நறுக்கிய எல்லா காய்கறிகளையும் ஒன்றாகச் சேர்க்கவும்.`,
        textTanglish: `Oru periya bowl la ${starTl} & cut panna ella veggies ah yum serunga.`,
      },
      {
        text: `Sprinkle salt, black pepper, ${spiceEn.replace(/_/g, ' ')}, and any chaat/seasoning masala evenly.`,
        textTa: 'உப்பு, மிளகுத்தூள் மற்றும் கொடுக்கப்பட்ட மசாலாப் பொடியை எல்லா இடத்திலும் படும்படி தூவவும்.',
        textTanglish: 'Uppu, milagu thool & masala podiyai ella edathulayum padura mari thoovunga.',
      },
      {
        text: 'Squeeze fresh lemon juice right before serving and toss gently from bottom to top using a big spoon.',
        textTa: 'பரிமாறுவதற்கு சற்று முன்பு எலுமிச்சை சாறு பிழிந்து, அடியிலிருந்து மேலாக மெதுவாகக் கிளறவும்.',
        textTanglish: 'Serve panradhuku munnadi fresh lemon juice pizhinju, medhuva keela irundhu mela mix pannunga.',
      },
      {
        text: 'Taste one spoon — add a tiny pinch of salt or lemon if you want more tanginess, and serve immediately while crunchy!',
        textTa: 'ஒரு ஸ்பூன் சுவைத்துப் பார்த்து, தேவைப்பட்டால் சிறிது உப்பு அல்லது எலுமிச்சை சேர்த்து மொறுமொறுப்பாக இருக்கும்போதே பரிமாறவும்!',
        textTanglish: 'Oru spoon taste paathu, venum na konjam uppu illa lemon serthu crunchy ah irukkumbodhey saapidunga!',
      },
    ];
  }

  const steps: RecipeStep[] = [
    // Step 1: Prep main ingredient
    {
      text: isEgg
        ? `Check eggs are fresh. If the dish needs boiled eggs, boil them 9 mins and peel; for scrambled/omelette, crack into a bowl and whisk lightly with a pinch of salt.`
        : isNonVeg
          ? `Wash ${starEn.toLowerCase()} well 2–3 times, drain excess water completely, and cut into even bite-sized pieces so every piece cooks at the same speed.`
          : `Rinse ${starEn.toLowerCase()} thoroughly, drain all water, and cut into small even pieces so it cooks evenly without turning mushy.`,
      textTa: isEgg
        ? 'முட்டைகளை தயாராக எடுக்கவும். அவித்த முட்டை என்றால் 9 நிமிடம் வேகவைத்து தோல் உரிக்கவும்; பொரியல்/ஆம்லெட் என்றால் ஒரு கிண்ணத்தில் உடைத்து சிறிது உப்பு சேர்த்து அடித்து வைக்கவும்.'
        : isNonVeg
          ? `${starTa} நன்றாக 2–3 முறை கழுவி, தண்ணீரை முழுவதுமாக வடித்து, சமமான சிறிய துண்டுகளாக நறுக்கி வைக்கவும். அப்போதுதான் ஒரே நேரத்தில் நன்கு வேகும்.`
          : `${starTa} நன்றாக கழுவி, தண்ணீரை வடித்து, ஒரே அளவிலான சிறிய துண்டுகளாக நறுக்கி வைக்கவும்.`,
      textTanglish: isEgg
        ? 'Muttai ready ah eduthukonga. Boiled egg na 9 mins vega vachu thol urichu vainga; scramble/omelette na bowl la udachu konjam uppu pottu whisk pannunga.'
        : isNonVeg
          ? `${starTl} 2–3 thadava nalla kazhuvi, thanni full ah vadichittu, sama size chinna piece ah cut panni vainga — appo dhaan ella piece um equal ah vegum.`
          : `${starTl} nalla kazhuvi, thanni vadichittu, ore size chinna piece ah cut panni vainga.`,
    },
    // Step 2: Prep mise-en-place
    {
      text: `Chop onion, tomato, garlic, and ginger finely. Keep all measured spice powders (${spiceEn.replace(/_/g, ' ')}, salt, chili/pepper) on a small plate beside the stove so nothing burns while cooking.`,
      textTa: 'வெங்காயம், தக்காளி, பூண்டு, இஞ்சியை பொடியாக நறுக்கவும். சமையலின்போது கருகாமல் இருக்க, எல்லா மசாலாப் பொடிகளையும் உப்பையும் அடுப்பின் அருகில் ஒரு தட்டில் அளந்து வைக்கவும்.',
      textTanglish: 'Vengayam, thakkali, poondu, inji ellathaiyum podiya cut pannunga. Cook pannumbodhu karugama irukka, ella masala podi & uppu stove pakkathula oru plate la ready ah eduthu vainga.',
    },
    // Step 3: Heat pan + oil
    {
      text: `Place a wide pan or kadai on MEDIUM flame. Add oil/butter/ghee and wait about 30 seconds until it turns warm and lightly shimmery (not smoking).`,
      textTa: 'அகலமான வாணலி அல்லது கடாயை மிதமான தீயில் வைக்கவும். எண்ணெய் அல்லது வெண்ணெய்/நெய் ஊற்றி, புகை வராமல் லேசாக சூடாகும் வரை 30 விநாடி காத்திருக்கவும்.',
      textTanglish: 'Oru agalamana pan illa kadaiyai MEDIUM flame la vainga. Ennai illa butter/nei oothi, pugai varama light ah soodaagura varai 30 seconds wait pannunga.',
      timerSeconds: 30,
      timerLabel: 'Warm oil',
      timerLabelTa: 'எண்ணெய் சூடாக்கவும்',
      timerLabelTanglish: 'Ennai soodu pannunga',
    },
    // Step 4: Temper aromatics / garlic
    {
      text: `Add whole spices (if using), garlic, and ginger first. Stir gently for 45–60 seconds until you smell a rich aroma — keep heat on medium-low so garlic stays golden, never dark brown.`,
      textTa: 'முதலில் தாளிப்பு பொருட்கள், பூண்டு மற்றும் இஞ்சியை சேர்க்கவும். பூண்டு கருகிவிடாமல் இருக்க குறைந்த தீயில் 45–60 விநாடி நல்ல மணம் வரும் வரை வதக்கவும்.',
      textTanglish: 'First thaalippu porutkal, poondu & inji serunga. Poondu karugama irukka medium-low flame la 45–60 seconds nalla vaasanai vara varai vadhakkunga.',
      timerSeconds: 60,
      timerLabel: 'Sizzle aromatics',
      timerLabelTa: 'பூண்டு இஞ்சி வதக்கவும்',
      timerLabelTanglish: 'Aromatics vadhakkunga',
    },
    // Step 5: Sauté onion
    {
      text: `Add chopped onion with a tiny pinch of salt (salt pulls out moisture so onion cooks faster). Sauté 2–3 minutes until translucent and lightly golden.`,
      textTa: 'நறுக்கிய வெங்காயத்துடன் ஒரு சிட்டிகை உப்பு சேர்த்து (உப்பு போட்டால் வெங்காயம் சீக்கிரம் வதங்கும்) கண்ணாடி போல பொன்னிறமாகும் வரை 2–3 நிமிடம் வதக்கவும்.',
      textTanglish: 'Cut panna vengayathoda oru chinna pinch uppu serunga (appo seekiram soft aagum). 2–3 nimisham light golden colour vara varai vadhakkunga.',
      timerSeconds: 150,
      timerLabel: 'Sauté onion',
      timerLabelTa: 'வெங்காயம் வதக்கவும்',
      timerLabelTanglish: 'Vengayam vadhakkunga',
    },
    // Step 6: Low flame spice rule!
    {
      text: `IMPORTANT: Lower flame to LOW before adding ${styleEn} spices (${spiceEn.replace(/_/g, ' ')}), chili/turmeric, and chopped tomato. Cook stirring 2–3 minutes until tomatoes turn soft and raw spice smell disappears.`,
      textTa: `முக்கியம்: ${styleTa} மசாலா, மிளகாய்/மஞ்சள் தூள் மற்றும் தக்காளி சேர்ப்பதற்கு முன் தீயை குறைவாக வைக்கவும். தக்காளி நன்கு குழைந்து, பச்சை வாசனை போகும் வரை 2–3 நிமிடம் கிளறி வதக்கவும்.`,
      textTanglish: `IMPORTANT: ${styleTl} masala, milagai/manjal thool & thakkali podradhuku munnadi flame ah LOW pannunga. Thakkali soft ah kuzhanju pachai vaasanai pora varai 2–3 mins vadhakkunga.`,
      timerSeconds: 180,
      timerLabel: 'Cook masala base',
      timerLabelTa: 'மசாலா வதக்கவும்',
      timerLabelTanglish: 'Masala vadhakkunga',
      tip: 'Always lower heat before adding powdered spices so they never burn or turn bitter.',
      tipTa: 'பொடி மசாலா சேர்க்கும்போது தீயை எப்போதும் குறைத்து வைத்தால் கசப்பு வராது.',
      tipTanglish: 'Powder masala podumbodhu flame eppovum low la vacha kasappu varadhu.',
    },
    // Step 7: Cook main ingredient
    {
      text: isSoup
        ? `Add ${starEn.toLowerCase()} and pour in water/broth. Bring to a gentle boil, then lower heat and simmer until ${starEn.toLowerCase()} is fully cooked and broth tastes rich.`
        : isCrispFry
          ? `Add ${starEn.toLowerCase()} and toss well to coat in masala. Cook uncovered on medium heat, stirring every 2 minutes, until edges turn golden and crispy.`
          : `Add ${starEn.toLowerCase()} and mix gently so every piece is coated with masala. ${isNonVeg ? 'Cover with a lid and cook on medium-low heat until meat/seafood is juicy and fully cooked through.' : 'Add 2–3 tbsp water if the pan looks dry, cover with a lid, and cook until tender.'}`,
      textTa: isSoup
        ? `${starTa} மற்றும் தேவையான தண்ணீர் ஊற்றி, ஒரு கொதி வந்ததும் தீயை குறைத்து நன்கு வேகும் வரை கொதிக்கவிடவும்.`
        : isCrispFry
          ? `${starTa} சேர்த்து மசாலா எல்லா இடத்திலும் படும்படி பிரட்டவும். மூடாமல் மிதமான தீயில் 2 நிமிடத்திற்கு ஒருமுறை கிளறி, பொன்னிறமாக மொறுமொறுப்பாகும் வரை வறுக்கவும்.`
          : `${starTa} சேர்த்து மசாலா நன்கு படும்படி கிளறவும். ${isNonVeg ? 'மூடி போட்டு மிதமான தீயில் நன்கு வேகும் வரை சமைக்கவும்.' : 'பாத்திரம் வறண்டு போனால் 2–3 டேபிள்ஸ்பூன் தண்ணீர் தெளித்து, மூடி போட்டு மென்மையாகும் வரை வேகவைக்கவும்.'}`,
      textTanglish: isSoup
        ? `${starTl} & thevaiyana thanni oothi, oru kodhi vandhadhum flame low panni nalla vegura varai simmer pannunga.`
        : isCrispFry
          ? `${starTl} serthu masala ella edathulayum padura mari mix pannunga. Moodama medium flame la 2 mins ku oru thadava kilarittu golden & crispy ah varunga.`
          : `${starTl} serthu masala nalla coat aagura mari mix pannunga. ${isNonVeg ? 'Moodi pottu medium-low flame la juicy & full ah vegura varai cook pannunga.' : 'Pan dry ah irundha 2–3 tbsp thanni thelichittu, moodi pottu soft ah vegura varai cook pannunga.'}`,
      timerSeconds: mainTimerSec,
      timerLabel: mainTimerEn,
      timerLabelTa: mainTimerTa,
      timerLabelTanglish: mainTimerTl,
    },
  ];

  // Step 8: Format-specific finishing step
  if (isRiceMix) {
    steps.push({
      text: 'Add cooled cooked rice (fluffed separately, not hot sticky rice). Toss gently from the bottom up on medium-high flame for 2 minutes so every grain absorbs flavor without breaking.',
      textTa: 'ஆறிய, உதிரியான சாதத்தை சேர்க்கவும் (சூடான சாதம் சேர்த்தால் குழைந்துவிடும்). சாதம் உடையாமல் அடியிலிருந்து மேலாக 2 நிமிடம் மிதமான தீயில் மெதுவாக கிளறவும்.',
      textTanglish: 'Aarina udhiriyaana saadham serunga (romba sooda irundha kuzhanjudum). Saadham udaiyama 2 mins medhuva keela irundhu mela toss pannunga.',
      timerSeconds: 120,
      timerLabel: 'Toss rice gently',
      timerLabelTa: 'சாதம் கிளறவும்',
      timerLabelTanglish: 'Saadham toss pannunga',
    });
  } else if (isRawRicePot) {
    steps.push({
      text: 'Add rinsed raw rice and measured water (usually 1 cup rice : 2 cups water). Stir once, cover tightly, and cook on LOW heat until water absorbs. Rest 5 minutes with lid closed before fluffing!',
      textTa: 'கழுவிய அரிசி மற்றும் அளந்த தண்ணீர் (1 கப் அரிசிக்கு 2 கப் தண்ணீர்) சேர்த்து ஒருமுறை கிளறி மூடி வைக்கவும். குறைந்த தீயில் வேகவைத்து, அடுப்பை அணைத்த பின் 5 நிமிடம் மூடியபடியே வைக்கவும் — அப்போதுதான் உதிரியாக வரும்!',
      textTanglish: 'Kazhuvina arisi & alandha thanni (1 cup arisikku 2 cup thanni) oothi oru thadava kilarittu tightly moodunga. Low flame la cook panni, off pannadhuku aprm 5 mins lid open pannama rest pannunga!',
      timerSeconds: 300,
      timerLabel: 'Rest covered',
      timerLabelTa: '5 நிமிடம் மூடி வைக்கவும்',
      timerLabelTanglish: '5 mins rest pannunga',
    });
  } else if (isNoodlesOrPasta) {
    steps.push({
      text: 'Toss cooked noodles or pasta into the pan along with 2 tbsp reserved boiling water (that starchy water makes the sauce silky and cling to every strand!). Mix well on medium heat for 90 seconds.',
      textTa: 'வேகவைத்த நூடுல்ஸ் அல்லது பாஸ்தாவை 2 டேபிள்ஸ்பூன் வேகவைத்த தண்ணீருடன் சேர்த்து 90 விநாடி நன்கு கிளறவும் — சாஸ் எல்லா இடத்திலும் நன்றாக ஒட்டும்!',
      textTanglish: 'Vega vacha noodles illa pasta oda 2 tbsp boil panna thanni serthu 90 seconds mix pannunga — sauce silky ah ella edathulayum ottum!',
      timerSeconds: 90,
      timerLabel: 'Coat sauce',
      timerLabelTa: 'சாஸ் கலக்கவும்',
      timerLabelTanglish: 'Sauce mix pannunga',
    });
  } else if (isWrapOrToast) {
    steps.push({
      text: 'Fill your bread/chapati evenly with the cooked stuffing. Toast on a hot lightly buttered tawa pressing gently with a spatula until golden crisp on both sides.',
      textTa: 'தயார் செய்த மசாலாவை பிரெட் அல்லது சப்பாத்தியில் சமமாக வைக்கவும். லேசாக வெண்ணெய் தடவிய சூடான தவாவில் வைத்து, இருபுறமும் பொன்னிறமாக மொறுமொறுப்பாக சுட்டு எடுக்கவும்.',
      textTanglish: 'Ready panna masalavai bread illa chapati la equal ah vainga. Butter thadaviya soodana tawa la rendu pakkamum golden crisp ah toast pannunga.',
      timerSeconds: 120,
      timerLabel: 'Toast crispy',
      timerLabelTa: 'மொறுமொறுப்பாக சுடவும்',
      timerLabelTanglish: 'Crisp toast pannunga',
    });
  }

  // Step 10: Check doneness visually before turning off flame
  steps.push({
    text: isNonVeg
      ? `Check doneness: cut the thickest piece of ${starEn.toLowerCase()} with a spoon — it should split easily and look fully cooked inside (no raw pink center). If still firm, cover and cook 2–3 minutes more.`
      : `Check doneness: press one piece of ${starEn.toLowerCase()} with the back of a spoon — it should feel tender and cooked through. If still firm, splash 1–2 tbsp water, cover, and cook 2 minutes more.`,
    textTa: isNonVeg
      ? `வெந்துவிட்டதா எனச் சரிபார்க்கவும்: ${starTa} துண்டை கரண்டியால் அழுத்திப் பார்க்கவும் — எளிதாக பிரிந்து, உள்ளேயும் நன்கு வெந்திருக்க வேண்டும். இல்லையெனில் மேலும் 2–3 நிமிடம் மூடி வேகவைக்கவும்.`
      : `வெந்துவிட்டதா எனச் சரிபார்க்கவும்: ${starTa} ஒரு துண்டை கரண்டியால் நசுக்கிப் பார்க்கவும் — மென்மையாக வெந்திருக்க வேண்டும். கடினமாக இருந்தால் 1–2 டேபிள்ஸ்பூன் தண்ணீர் தெளித்து மேலும் 2 நிமிடம் வேகவைக்கவும்.`,
    textTanglish: isNonVeg
      ? `Vendhurukka nu check pannunga: ${starTl} periya piece ah spoon la light ah press panni paarunga — easy ah cut aagi ulleyum nalla vendhirukkanum. Illa na 2–3 mins moodi cook pannunga.`
      : `Vendhurukka nu check pannunga: ${starTl} oru piece ah spoon pinpakkam vachu press pannunga — soft ah irukkanum. Hard ah irundha 1–2 tbsp thanni thelichittu 2 mins moodi cook pannunga.`,
  });

  // Step 11: Taste & balance
  steps.push({
    text: 'Taste a small spoon now and balance flavor: add a pinch of salt if flat, a splash of hot water if gravy is too thick, or a squeeze of lemon AFTER turning off the heat.',
    textTa: 'இப்போது சிறிது சுவைத்துப் பாருங்கள்: உப்பு குறைந்தால் சிறிது சேர்க்கவும்; குழம்பு கெட்டியாக இருந்தால் சுடுதண்ணீர் சேர்க்கவும்; எலுமிச்சை சாறை எப்போதும் அடுப்பை அணைத்த பின்னரே பிழியவும்.',
    textTanglish: 'Ippo konjam taste paathu balance pannunga: uppu kammiya irundha konjam serunga, gravy thick ah irundha hot water oothunga, lemon juice stove off pannadhuku aprm pizhiyunga.',
  });

  // Step 12: Finish & serve
  steps.push({
    text: 'Turn off the stove, scatter fresh coriander/herbs on top, and serve piping hot right away for the best flavor and texture!',
    textTa: 'அடுப்பை அணைத்து, மேலே நறுக்கிய கொத்தமல்லி தூவி, சூடாக இருக்கும்போதே பரிமாறவும் — சுவையும் மணமும் அட்டகாசமாக இருக்கும்!',
    textTanglish: 'Stove off pannitu, mela fresh kothamalli thoovi, sooda irukkumbodhey serve pannunga — taste & vaasanai super ah irukkum!',
  });

  return steps;
}
