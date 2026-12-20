import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Play,
  Search,
  Share2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { MASALA_RECIPES, type MasalaItem } from '../data/masalas';
import { useVoiceChef } from '../hooks/useVoiceChef';
import type { AppLanguage } from '../i18n/ui';
import { openWhatsApp } from '../utils/share';

interface MasalaViewProps {
  lang: AppLanguage;
}

function getFullMasalaSteps(m: MasalaItem, lang: AppLanguage): string[] {
  const core = lang === 'ta' ? m.stepsTa : lang === 'tanglish' ? m.stepsTl : m.stepsEn;
  const prep =
    lang === 'ta'
      ? `முதலில் அனைத்து பொருட்களையும் அளந்து உலர்ந்த தட்டில் தயாராக வைக்கவும். ஈரம் இல்லாத சுத்தமான கடாய் மற்றும் மிக்ஸி ஜாரை எடுத்துக் கொள்ளவும்.`
      : lang === 'tanglish'
        ? `First ella porutkalaiyum measure panni oru dry plate la ready ah vainga. Eeram illadha clean kadai & mixie jar eduthukonga.`
        : `Measure all spices onto a clean dry plate first. Make sure your pan and grinder jar are 100% bone dry so the masala never clumps or spoils.`;

  const cool =
    lang === 'ta'
      ? `வறுத்த பொருட்களை உடனே ஒரு அகலமான தட்டில் கொட்டி, 10–15 நிமிடம் முழுவதுமாக ஆற விடவும் (சூடாக அரைத்தால் மசாலா ஈரமாகி கட்டி பிடிக்கும்).`
      : lang === 'tanglish'
        ? `Varutha spices ah odaney oru agalamana plate la kotti 10–15 mins full ah aara vidunga (sooda araicha masala eeram aagi katti pidikkum).`
        : `Spread roasted spices onto a wide plate and let cool completely for 10–15 minutes (grinding hot traps steam and makes masala clump).`;

  const store =
    lang === 'ta'
      ? `உலர்ந்த கண்ணாடி ஜாரில் காற்று புகாமல் சேமிக்கவும் (${m.shelfLife.ta}). எப்போதும் ஈரமில்லாத உலர்ந்த ஸ்பூன் மட்டுமே பயன்படுத்தவும்!`
      : lang === 'tanglish'
        ? `Dry glass jar la airtight ah store pannunga (${m.shelfLife.tl}). Eppovum eeram illadha dry spoon mattum use pannunga!`
        : `Seal in a completely dry airtight glass jar (${m.shelfLife.en}). Always scoop with a dry spoon to lock in aroma!`;

  return [prep, ...core, cool, store];
}

export function MasalaView({ lang }: MasalaViewProps) {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<'all' | 'tamil' | 'indian' | 'world'>('all');
  const [openId, setOpenId] = useState<string | null>(MASALA_RECIPES[0]?.id ?? null);
  const [cookMasala, setCookMasala] = useState<MasalaItem | null>(null);
  const [stepIdx, setStepIdx] = useState(0);
  const voice = useVoiceChef();

  const heading =
    lang === 'ta'
      ? 'வீட்டுமுறை மசாலா பொடிகள்'
      : lang === 'tanglish'
        ? 'Homemade Masala Guide'
        : 'Homemade Masalas';

  const subtitle =
    lang === 'ta'
      ? 'எல்லா முக்கிய மசாலாக்களும் வீட்டிலேயே ஈசியா செய்யும் முறை'
      : lang === 'tanglish'
        ? 'Ella masala vum veetla easy ah seyyura step-by-step guide'
        : 'Full step-by-step ratios to roast, cool, grind & store spice blends';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MASALA_RECIPES.filter((m) => {
      if (cat !== 'all' && m.category !== cat) return false;
      if (!q) return true;
      const hay = `${m.nameEn} ${m.nameTa} ${m.nameTl} ${m.usedFor.en} ${m.usedFor.ta} ${m.usedFor.tl}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, cat]);

  const getName = (m: MasalaItem) => (lang === 'ta' ? m.nameTa : lang === 'tanglish' ? m.nameTl : m.nameEn);
  const getUsedFor = (m: MasalaItem) => (lang === 'ta' ? m.usedFor.ta : lang === 'tanglish' ? m.usedFor.tl : m.usedFor.en);
  const getShelf = (m: MasalaItem) => (lang === 'ta' ? m.shelfLife.ta : lang === 'tanglish' ? m.shelfLife.tl : m.shelfLife.en);

  const shareMasala = (m: MasalaItem) => {
    const fullSteps = getFullMasalaSteps(m, lang);
    const lines = [
      `${m.emoji} *${getName(m)}*`,
      `🫙 ${getShelf(m)}`,
      '',
      '*Ingredients:*',
      ...m.ingredients.map((i) => `• ${i}`),
      '',
      '*Step-by-Step:*',
      ...fullSteps.map((s, idx) => `${idx + 1}. ${s}`),
      '',
      'Fridge to Feast — by jayasurya',
    ];
    openWhatsApp(lines.join('\n'));
  };

  const openStepMode = (m: MasalaItem) => {
    setCookMasala(m);
    setStepIdx(0);
  };

  const activeSteps = cookMasala ? getFullMasalaSteps(cookMasala, lang) : [];
  const isDone = cookMasala !== null && stepIdx >= activeSteps.length;

  return (
    <div className="mx-auto max-w-lg px-4 pt-3 pb-8">
      <header className="mb-4">
        <h1 className="text-[24px] font-extrabold tracking-[-0.02em]" style={{ color: 'var(--ink-primary)' }}>
          {heading}
        </h1>
        <p className="mt-0.5 text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
          {subtitle}
        </p>
      </header>

      <div className="relative mb-3">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: 'var(--ink-muted)' }} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            lang === 'ta'
              ? 'சாம்பார், கரம் மசாலா, பிரியாணி தேடுங்க...'
              : 'Search sambar podi, garam, biryani, taco...'
          }
          className="min-h-[44px] w-full rounded-xl border pl-9 pr-9 text-[14px] font-medium outline-none"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-primary)',
          }}
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full"
            style={{ color: 'var(--ink-muted)', backgroundColor: 'var(--bg-muted)' }}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="mb-4 grid grid-cols-4 gap-1 rounded-xl p-1" style={{ backgroundColor: 'var(--bg-muted)' }}>
        {(
          [
            { id: 'all', en: 'All', ta: 'எல்லாம்', tl: 'Ellam' },
            { id: 'tamil', en: 'Tamil', ta: 'தமிழ்', tl: 'Tamil' },
            { id: 'indian', en: 'Indian', ta: 'இந்தியா', tl: 'Indian' },
            { id: 'world', en: 'World', ta: 'உலகம்', tl: 'World' },
          ] as const
        ).map((opt) => {
          const active = cat === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setCat(opt.id)}
              className="min-h-[34px] rounded-lg text-[12px] font-bold transition"
              style={{
                backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                color: active ? 'var(--accent-primary)' : 'var(--ink-secondary)',
                boxShadow: active ? 'var(--shadow-card)' : 'none',
              }}
            >
              {lang === 'ta' ? opt.ta : lang === 'tanglish' ? opt.tl : opt.en}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {filtered.map((m) => {
          const expanded = openId === m.id;
          const steps = getFullMasalaSteps(m, lang);
          return (
            <article
              key={m.id}
              className="overflow-hidden rounded-2xl border transition"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: expanded ? 'var(--accent-primary)' : 'var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <button
                type="button"
                onClick={() => setOpenId(expanded ? null : m.id)}
                className="flex w-full items-center gap-3 p-3.5 text-left"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl"
                  style={{ backgroundColor: m.accentBg }}
                >
                  {m.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-[15.5px] font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {getName(m)}
                  </h2>
                  <p className="mt-0.5 truncate text-[12px]" style={{ color: 'var(--ink-secondary)' }}>
                    {getUsedFor(m)}
                  </p>
                </div>
                {expanded ? (
                  <ChevronUp className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                ) : (
                  <ChevronDown className="h-5 w-5 shrink-0" style={{ color: 'var(--ink-muted)' }} />
                )}
              </button>

              {expanded && (
                <div className="border-t px-4 pt-3 pb-4" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold"
                      style={{ backgroundColor: 'var(--status-ready-soft)', color: 'var(--status-ready)' }}
                    >
                      <Clock className="h-3 w-3" />
                      {getShelf(m)}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openStepMode(m)}
                        className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold text-white"
                        style={{ backgroundColor: 'var(--accent-primary)' }}
                      >
                        <Play className="h-3 w-3" />
                        {lang === 'ta' ? 'படிப்படியாக' : 'Step Mode'}
                      </button>
                      <button
                        type="button"
                        onClick={() => shareMasala(m)}
                        className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--status-ready)',
                          backgroundColor: 'var(--bg-surface)',
                        }}
                      >
                        <Share2 className="h-3 w-3" />
                        WhatsApp
                      </button>
                    </div>
                  </div>

                  <h3 className="mb-2 text-[11.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                    {lang === 'ta' ? 'தேவையான பொருட்கள்' : lang === 'tanglish' ? 'Thevaiyana Porutkal' : 'Ingredients'}
                  </h3>
                  <ul className="mb-4 flex flex-wrap gap-1.5">
                    {m.ingredients.map((ing) => (
                      <li
                        key={ing}
                        className="rounded-lg px-2.5 py-1 text-[12px] font-semibold"
                        style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-primary)' }}
                      >
                        {ing}
                      </li>
                    ))}
                  </ul>

                  <h3 className="mb-2 text-[11.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                    {lang === 'ta'
                      ? `எளிய செய்முறை (${steps.length} படிகள்)`
                      : lang === 'tanglish'
                        ? `Easy Seymurai (${steps.length} Steps)`
                        : `Step-by-Step (${steps.length} Steps)`}
                  </h3>
                  <ol className="space-y-2.5">
                    {steps.map((step, idx) => (
                      <li key={idx} className="flex gap-2.5 text-[13.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        <span
                          className="tabular-nums mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
                          style={{ backgroundColor: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}
                        >
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Full-Screen Interactive Step-by-Step Masala Mode */}
      {cookMasala && (
        <div
          className="fixed inset-0 z-50 flex flex-col"
          style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--ink-primary)' }}
          role="dialog"
          aria-modal="true"
        >
          <header className="px-4 pt-4 pb-2">
            <div className="mx-auto flex max-w-lg items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  voice.stop();
                  setCookMasala(null);
                }}
                aria-label="Close masala guide"
                className="flex h-10 w-10 items-center justify-center rounded-full border"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                <X className="h-5 w-5" />
              </button>
              <div className="min-w-0 flex-1 text-center">
                <p className="truncate text-[14px] font-bold">
                  {cookMasala.emoji} {getName(cookMasala)}
                </p>
                <p className="tabular-nums text-[11.5px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  {isDone ? 'Ready!' : `${Math.min(stepIdx + 1, activeSteps.length)} / ${activeSteps.length}`}
                </p>
              </div>
              {voice.supported ? (
                <button
                  type="button"
                  onClick={() => {
                    if (voice.speaking) voice.stop();
                    else if (!isDone) {
                      const taSteps = getFullMasalaSteps(cookMasala, 'ta');
                      voice.speak(
                        `Step ${stepIdx + 1}. ${activeSteps[stepIdx]}`,
                        lang,
                        `படி ${stepIdx + 1}. ${taSteps[stepIdx]}`,
                      );
                    }
                  }}
                  aria-label={voice.speaking ? 'Stop voice' : 'Listen to step'}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: voice.speaking ? '#DC2626' : 'var(--accent-primary)' }}
                >
                  {voice.speaking ? <VolumeX className="h-4.5 w-4.5" /> : <Volume2 className="h-4.5 w-4.5" />}
                </button>
              ) : (
                <div className="w-10" />
              )}
            </div>
            <div className="mx-auto mt-3 h-1.5 max-w-lg overflow-hidden rounded-full" style={{ backgroundColor: 'var(--border-subtle)' }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${isDone ? 100 : ((stepIdx + 1) / activeSteps.length) * 100}%`,
                  backgroundColor: isDone ? 'var(--status-ready)' : 'var(--accent-primary)',
                }}
              />
            </div>
          </header>

          <main className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-5 py-6">
            {isDone ? (
              <div className="rounded-3xl border p-8 text-center" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
                <CheckCircle2 className="mx-auto h-14 w-14" style={{ color: 'var(--status-ready)' }} />
                <h2 className="mt-4 text-[24px] font-extrabold">
                  {lang === 'ta' ? 'மசாலா ரெடி!' : lang === 'tanglish' ? 'Masala Ready!' : 'Masala Ready!'} {cookMasala.emoji}
                </h2>
                <p className="mt-2 text-[14px]" style={{ color: 'var(--ink-secondary)' }}>
                  {getShelf(cookMasala)}
                </p>
                <button
                  type="button"
                  onClick={() => setCookMasala(null)}
                  className="mt-6 min-h-[48px] w-full rounded-xl font-bold text-white"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                >
                  {lang === 'ta' ? 'முடிந்தது' : 'Done'}
                </button>
              </div>
            ) : (
              <div className="rounded-3xl border p-6" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
                <span className="tabular-nums inline-flex rounded-full px-3 py-1 text-[12px] font-extrabold uppercase" style={{ backgroundColor: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}>
                  Step {stepIdx + 1}
                </span>
                <p className="mt-4 text-[20px] font-semibold leading-[1.5]">
                  {activeSteps[stepIdx]}
                </p>
              </div>
            )}
          </main>

          {!isDone && (
            <footer className="border-t px-4 py-3 pb-safe" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface)' }}>
              <div className="mx-auto flex max-w-lg items-center gap-3">
                <button
                  type="button"
                  disabled={stepIdx === 0}
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                  className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl border text-[15px] font-bold disabled:opacity-40"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <ArrowLeft className="h-5 w-5" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setStepIdx((i) => i + 1)}
                  className="flex min-h-[52px] flex-[1.5] items-center justify-center gap-2 rounded-2xl text-[15px] font-extrabold text-white"
                  style={{ backgroundColor: stepIdx + 1 >= activeSteps.length ? 'var(--status-ready)' : 'var(--accent-primary)' }}
                >
                  <span>{stepIdx + 1 >= activeSteps.length ? 'Finish' : 'Next Step'}</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </footer>
          )}
        </div>
      )}
    </div>
  );
}
