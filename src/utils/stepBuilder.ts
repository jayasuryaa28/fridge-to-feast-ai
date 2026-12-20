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
 * Produces crystal-clear, exact minute-by-minute cooking steps:
 * "FIRST put X → wait 1 min → NEXT after 2 mins put Y → ..."
 * in pure English, Tamil (தமிழ்), and Tanglish with flame levels & timers.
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
  const isRiceMix = ['sadam', 'fried-rice', 'bibimbap', 'burrito'].includes(formatId);
  const isRawRicePot = ['pulao', 'biryani', 'paella', 'risotto', 'pilaf'].includes(formatId);
  const isNoodlesOrPasta = ['noodles', 'noodle-bowl', 'chow-mein', 'pad-thai', 'ramen', 'pho', 'pasta', 'arrabbiata', 'alfredo'].includes(formatId);
  const isColdNoCook = ['salad', 'chaat-bowl', 'mezze-bowl'].includes(formatId);
  const isWrapOrToast = ['wrap', 'toast', 'sandwich', 'flatbread', 'quesadilla', 'taco', 'nacho-cup'].includes(formatId);
  const isCrispFry = ['varuval', 'pepper-fry', 'tikki', 'croquette', 'tempura', 'katsu-bowl', 'manchurian'].includes(formatId);
  const isSoup = ['soup', 'miso-broth', 'pho', 'ramen'].includes(formatId);

  if (isColdNoCook) {
    return [
      {
        text: `FIRST (0 min): Wash ${starEn.toLowerCase()} well and drain ALL water completely using a strainer.`,
        textTa: `முதலில் (0 நிமி): ${starTa} நன்றாக கழுவி, தண்ணீர் இல்லாமல் முழுவதுமாக வடிக்கவும்.`,
        textTanglish: `FIRST (0 min): ${starTl} nalla kazhuvi, thanni full ah vadichittu vainga.`,
      },
      {
        text: `NEXT (After 1 min): Finely chop onion, tomato, cucumber, and fresh herbs into small even pieces.`,
        textTa: `அடுத்து (1 நிமி கழித்து): வெங்காயம், தக்காளி, வெள்ளரிக்காய், கொத்தமல்லியை சிறிய துண்டுகளாக நறுக்கவும்.`,
        textTanglish: `NEXT (1 min aprm): Vengayam, thakkali, vellarikkai, kothamalli ellam podiya cut pannunga.`,
      },
      {
        text: isEgg
          ? `NEXT (Boil 9 mins): Boil eggs for 9 minutes, cool in water, peel, and quarter.`
          : `NEXT (3 mins): If ${starEn.toLowerCase()} is raw/firm, steam or boil 3 minutes, then drain and cool.`,
        textTa: isEgg
          ? `அடுத்து (9 நிமி வேகவைக்கவும்): முட்டையை 9 நிமிடம் வேகவைத்து, ஆறவிட்டு தோல் உரித்து நறுக்கவும்.`
          : `அடுத்து (3 நிமி): ${starTa} கடினமாக இருந்தால் 3 நிமிடம் வேகவைத்து தண்ணீரை வடித்து ஆறவிடவும்.`,
        textTanglish: isEgg
          ? `NEXT (9 mins boil): Muttaiyai 9 mins boil panni, aara vachu thol urichu cut pannunga.`
          : `NEXT (3 mins): ${starTl} hard ah irundha 3 mins boil/steam panni vadichu aara vidunga.`,
        timerSeconds: isEgg ? 540 : 180,
        timerLabel: isEgg ? 'Boil eggs 9 min' : 'Soften 3 min',
        timerLabelTa: isEgg ? 'முட்டை 9 நிமி வேகவைக்கவும்' : '3 நிமி வேகவைக்கவும்',
        timerLabelTanglish: isEgg ? 'Muttai 9 min boil' : '3 min boil pannunga',
      },
      {
        text: `NEXT: Put ${starEn.toLowerCase()} + all chopped veggies into a big bowl.`,
        textTa: `அடுத்து: ஒரு பெரிய கிண்ணத்தில் ${starTa} மற்றும் நறுக்கிய காய்களை ஒன்றாக போடவும்.`,
        textTanglish: `NEXT: Oru periya bowl la ${starTl} + cut panna veggies ellam serunga.`,
      },
      {
        text: `THEN: Add salt, pepper, and ${spiceEn.replace(/_/g, ' ')} evenly over everything.`,
        textTa: `பிறகு: உப்பு, மிளகுத்தூள் மற்றும் ${styleTa} மசாலா பொடியை எல்லா இடத்திலும் படும்படி தூவவும்.`,
        textTanglish: `THEN: Uppu, milagu & ${styleTl} masala podi mela equal ah thoovunga.`,
      },
      {
        text: `FINALLY: Squeeze fresh lemon juice right before eating, toss well, and serve immediately!`,
        textTa: `கடைசியாக: சாப்பிடுவதற்கு முன்பு எலுமிச்சை சாறு பிழிந்து நன்கு கலந்து உடனே பரிமாறவும்!`,
        textTanglish: `FINALLY: Saapidradhuku munnadi fresh lemon juice pizhinju, nalla mix panni odaney serve pannunga!`,
      },
    ];
  }

  const steps: RecipeStep[] = [
    {
      text: isEgg
        ? `PREP FIRST (0 min): Keep eggs, chopped onion, tomato, and measured spices (${spiceEn.replace(/_/g, ' ')}) on a plate beside the stove.`
        : `PREP FIRST (0 min): Wash & cut ${starEn.toLowerCase()} into even small pieces. Keep chopped onion, garlic, tomato, and spices (${spiceEn.replace(/_/g, ' ')}) ready beside the stove.`,
      textTa: isEgg
        ? `முதலில் தயார் (0 நிமி): முட்டை, நறுக்கிய வெங்காயம், தக்காளி மற்றும் மசாலாப் பொடிகளை அடுப்பின் அருகில் தட்டில் தயாராக வைக்கவும்.`
        : `முதலில் தயார் (0 நிமி): ${starTa} நன்றாக கழுவி சிறிய துண்டுகளாக நறுக்கவும். வெங்காயம், பூண்டு, தக்காளி மற்றும் மசாலாக்களை அடுப்பின் அருகில் தயாராக வைக்கவும்.`,
      textTanglish: isEgg
        ? `FIRST PREP (0 min): Muttai, cut panna vengayam, thakkali & masala powders ellathaiyum stove pakkathula ready ah vainga.`
        : `FIRST PREP (0 min): ${starTl} nalla kazhuvi chinna piece ah cut pannunga. Vengayam, poondu, thakkali & masala stove pakkathula ready ah vainga.`,
    },
    {
      text: `START (00:00 — Medium flame): Put oil / butter / ghee into a wide pan. Wait 30 seconds until it turns warm (no smoke).`,
      textTa: `தொடக்கம் (00:00 — மிதமான தீ): வாணலியில் எண்ணெய் / வெண்ணெய் / நெய் ஊற்றி, புகை வராமல் சூடாகும் வரை 30 விநாடி காத்திருக்கவும்.`,
      textTanglish: `START (00:00 — Medium flame): Pan la ennai / butter / nei oothunga. 30 seconds pugai varama soodaagura varai wait pannunga.`,
      timerSeconds: 30,
      timerLabel: 'Wait 30s',
      timerLabelTa: '30 விநாடி சூடாக்கவும்',
      timerLabelTanglish: '30 sec wait pannunga',
    },
    {
      text: `NEXT (After 30 sec): First drop garlic, ginger & whole spices. Stir for 1 minute on medium-low flame until fragrant (don't let garlic turn black).`,
      textTa: `அடுத்து (30 விநாடி கழித்து): முதலில் பூண்டு, இஞ்சி மற்றும் தாளிப்பு பொருட்களை போடவும். 1 நிமிடம் குறைந்த தீயில் நல்ல மணம் வரும் வரை வதக்கவும்.`,
      textTanglish: `NEXT (30 sec aprm): First poondu, inji & whole spices podunga. 1 min low-medium flame la nalla vaasanai vara varai vadhakkunga (karugama paarunga).`,
      timerSeconds: 60,
      timerLabel: '1 min aromatics',
      timerLabelTa: '1 நிமி வதக்கவும்',
      timerLabelTanglish: '1 min vadhakkunga',
    },
    {
      text: `NEXT (After 1 min): Now add chopped onion + 1 tiny pinch of salt. Stir for 2 minutes until onion turns soft and glossy golden.`,
      textTa: `அடுத்து (1 நிமி கழித்து): இப்போது வெங்காயம் + ஒரு சிட்டிகை உப்பு போடவும். 2 நிமிடம் மென்மையாகி பொன்னிறமாகும் வரை வதக்கவும்.`,
      textTanglish: `NEXT (1 min aprm): Ippo cut panna vengayam + oru pinch uppu podunga. 2 mins soft & golden color vara varai vadhakkunga.`,
      timerSeconds: 120,
      timerLabel: '2 min onion',
      timerLabelTa: '2 நிமி வெங்காயம்',
      timerLabelTanglish: '2 min vengayam',
    },
    {
      text: `NEXT (After 2 mins — LOW FLAME!): Lower heat FIRST, then put tomato, chili/turmeric powder & ${styleEn} spices (${spiceEn.replace(/_/g, ' ')}). Cook 2–3 mins until tomato turns mushy.`,
      textTa: `அடுத்து (2 நிமி கழித்து — குறைந்த தீ!): முதலில் தீயை குறைக்கவும். பிறகு தக்காளி, மிளகாய்/மஞ்சள் தூள் மற்றும் ${styleTa} மசாலா போட்டு 2–3 நிமிடம் குழையும் வரை வதக்கவும்.`,
      textTanglish: `NEXT (2 mins aprm — LOW FLAME!): First flame ah LOW pannunga. Aprm thakkali, milagai/manjal thool & ${styleTl} masala pottu 2–3 mins mushy ah cook pannunga.`,
      timerSeconds: 150,
      timerLabel: '2.5 min masala',
      timerLabelTa: '2½ நிமி மசாலா',
      timerLabelTanglish: '2.5 min masala',
      tip: 'Lowering flame before adding spice powders keeps color bright and stops bitter burning.',
      tipTa: 'பொடி மசாலா போடும் முன் தீயை குறைத்தால் கசப்பு வராது, நிறமும் நன்றாக இருக்கும்.',
      tipTanglish: 'Powder masala podradhuku munnadi flame low panna karugama bright color la varum.',
    },
    {
      text: isSoup
        ? `NEXT (After masala): Put ${starEn.toLowerCase()} in FIRST, stir 1 min, then pour in water/broth and simmer ${mainMins} minutes until tender.`
        : isCrispFry
          ? `NEXT (After masala): Add ${starEn.toLowerCase()} and toss well. Cook UNCOVERED ${mainMins} minutes, flipping every 2 minutes, until crispy golden.`
          : `NEXT (After masala): Now add ${starEn.toLowerCase()}. Mix 1 minute, add 2–3 tbsp water if dry, COVER with lid, and cook ${mainMins} minutes until fully tender.`,
      textTa: isSoup
        ? `அடுத்து: இப்போது ${starTa} சேர்த்து 1 நிமிடம் கிளறவும். பிறகு தண்ணீர் ஊற்றி ${mainMins} நிமிடம் நன்கு வேகும் வரை கொதிக்கவிடவும்.`
        : isCrispFry
          ? `அடுத்து: ${starTa} சேர்த்து நன்கு பிரட்டவும். மூடாமல் ${mainMins} நிமிடம், 2 நிமிடத்திற்கு ஒருமுறை திருப்பி மொறுமொறுப்பாக வறுக்கவும்.`
          : `அடுத்து: இப்போது ${starTa} போட்டு 1 நிமிடம் கிளறவும். வறண்டிருந்தால் 2–3 ஸ்பூன் தண்ணீர் தெளித்து, மூடி போட்டு ${mainMins} நிமிடம் நன்கு வேகவைக்கவும்.`,
      textTanglish: isSoup
        ? `NEXT: Ippo ${starTl} pottu 1 min mix pannunga. Aprm thanni oothi ${mainMins} mins nalla vegura varai boil/simmer pannunga.`
        : isCrispFry
          ? `NEXT: ${starTl} pottu nalla coat pannunga. Lid moodama ${mainMins} mins, 2 mins ku oru thadava flip panni crispy ah fry pannunga.`
          : `NEXT: Ippo ${starTl} pottu 1 min mix pannunga. Dry ah irundha 2–3 tbsp thanni thelichittu, moodi vachu ${mainMins} mins nalla vegura varai cook pannunga.`,
      timerSeconds: mainTimerSec,
      timerLabel: mainTimerEn,
      timerLabelTa: mainTimerTa,
      timerLabelTanglish: mainTimerTl,
    },
  ];

  if (isRiceMix) {
    steps.push({
      text: `NEXT (After ${mainMins} mins): Put cooled, fluffy cooked rice on top. Toss gently from bottom up for 2 minutes on medium flame.`,
      textTa: `அடுத்து (${mainMins} நிமி கழித்து): ஆறிய உதிரியான சாதத்தை சேர்த்து, சாதம் உடையாமல் 2 நிமிடம் மெதுவாக கிளறவும்.`,
      textTanglish: `NEXT (${mainMins} mins aprm): Aarina udhiri saadham pottu, udaiyama 2 mins medhuva keela irundhu mela toss pannunga.`,
      timerSeconds: 120,
      timerLabel: '2 min toss rice',
      timerLabelTa: '2 நிமி சாதம் கிளறவும்',
      timerLabelTanglish: '2 min rice toss',
    });
  } else if (isRawRicePot) {
    steps.push({
      text: `NEXT: Put washed raw rice + measured water (1 cup rice : 2 cups water). Cover tight on LOW heat until cooked, then REST 5 minutes covered before opening.`,
      textTa: `அடுத்து: கழுவிய அரிசி + தண்ணீர் (1 கப் அரிசிக்கு 2 கப் தண்ணீர்) ஊற்றி மூடி குறைந்த தீயில் வேகவைக்கவும். வெந்ததும் 5 நிமிடம் திறக்காமல் அப்படியே விடவும்.`,
      textTanglish: `NEXT: Kazhuvina arisi + thanni (1 cup arisi : 2 cup thanni) oothi tightly moodi low flame la cook pannunga. Off pannadhuku aprm 5 mins open pannama rest pannunga.`,
      timerSeconds: 300,
      timerLabel: 'Rest 5 min',
      timerLabelTa: '5 நிமி மூடி வைக்கவும்',
      timerLabelTanglish: '5 min rest',
    });
  } else if (isNoodlesOrPasta) {
    steps.push({
      text: `NEXT: Put cooked noodles/pasta + 2 tbsp boiling water into the pan. Toss briskly for 90 seconds so the sauce coats every strand.`,
      textTa: `அடுத்து: வேகவைத்த நூடுல்ஸ்/பாஸ்தா + 2 ஸ்பூன் சூடான தண்ணீர் சேர்த்து 90 விநாடி நன்கு கிளறவும்.`,
      textTanglish: `NEXT: Boil panna noodles/pasta + 2 tbsp hot water pan la pottu 90 seconds nalla toss pannunga.`,
      timerSeconds: 90,
      timerLabel: '90s sauce toss',
      timerLabelTa: '90 விநாடி கிளறவும்',
      timerLabelTanglish: '90 sec toss',
    });
  } else if (isWrapOrToast) {
    steps.push({
      text: `NEXT: Spoon filling into bread/chapati and toast 2 minutes per side on a lightly buttered tawa until golden crisp.`,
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
      ? `CHECK FIRST: Cut the biggest piece with a spoon — if soft and cooked inside (no pink center), you're ready! Otherwise cover 2 more minutes.`
      : `CHECK FIRST: Press one piece gently with a spoon — if soft and tender, turn off heat! If still hard, splash 1 tbsp water and cook 2 more minutes.`,
    textTa: isNonVeg
      ? `சரிபார்க்கவும்: பெரிய துண்டை கரண்டியால் பிரித்துப் பார்க்கவும் — உள்ளேயும் நன்கு வெந்திருந்தால் போதும்! இல்லையென்றால் 2 நிமிடம் கூடுதலாக வேகவைக்கவும்.`
      : `சரிபார்க்கவும்: ஒரு துண்டை கரண்டியால் அழுத்திப் பார்க்கவும் — மென்மையாக இருந்தால் அடுப்பை அணைக்கலாம்! இல்லையெனில் 2 நிமிடம் வேகவைக்கவும்.`,
    textTanglish: isNonVeg
      ? `CHECK FIRST: Periya piece ah spoon la cut panni paarunga — ulleyum nalla vendhurundha ready! Illa na innum 2 mins moodi cook pannunga.`
      : `CHECK FIRST: Oru piece ah spoon la press panni paarunga — soft ah irundha ready! Hard ah irundha 1 tbsp thanni thelichittu 2 mins cook pannunga.`,
  });

  steps.push({
    text: `FINALLY (Off-heat): Turn off stove. Taste for salt, squeeze fresh lemon if desired, garnish with coriander, and serve hot!`,
    textTa: `கடைசியாக: அடுப்பை அணைக்கவும்! உப்பு சரிபார்த்து, விரும்பினால் எலுமிச்சை சாறு பிழிந்து, கொத்தமல்லி தூவி சூடாகப் பரிமாறவும்!`,
    textTanglish: `FINALLY (Stove off): Stove off pannunga! Uppu check panni, venum na lemon pizhinju, kothamalli thoovi sooda serve pannunga!`,
  });

  return steps;
}
