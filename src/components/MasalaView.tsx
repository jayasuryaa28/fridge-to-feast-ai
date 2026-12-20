import { ChevronDown, ChevronUp, Clock, Search, Share2, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MASALA_RECIPES, type MasalaItem } from '../data/masalas';
import type { AppLanguage } from '../i18n/ui';
import { openWhatsApp } from '../utils/share';

interface MasalaViewProps {
  lang: AppLanguage;
}

export function MasalaView({ lang }: MasalaViewProps) {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<'all' | 'tamil' | 'indian' | 'world'>('all');
  const [openId, setOpenId] = useState<string | null>(MASALA_RECIPES[0]?.id ?? null);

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
        : 'Step-by-step ratios to roast, grind & store essential spice blends';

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
  const getSteps = (m: MasalaItem) => (lang === 'ta' ? m.stepsTa : lang === 'tanglish' ? m.stepsTl : m.stepsEn);

  const shareMasala = (m: MasalaItem) => {
    const lines = [
      `${m.emoji} *${getName(m)}*`,
      `🫙 ${getShelf(m)}`,
      '',
      '*Ingredients:*',
      ...m.ingredients.map((i) => `• ${i}`),
      '',
      '*Steps:*',
      ...getSteps(m).map((s, idx) => `${idx + 1}. ${s}`),
      '',
      'Fridge to Feast — by jayasurya',
    ];
    openWhatsApp(lines.join('\n'));
  };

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

      {/* Search */}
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

      {/* Category pills */}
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

      {/* Expandable Masala Guide Cards */}
      <div className="space-y-3">
        {filtered.map((m) => {
          const expanded = openId === m.id;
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
                    {lang === 'ta' ? 'எளிய செய்முறை' : lang === 'tanglish' ? 'Easy Seymurai' : 'Easy Steps'}
                  </h3>
                  <ol className="space-y-2">
                    {getSteps(m).map((step, idx) => (
                      <li key={idx} className="flex gap-2.5 text-[13.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        <span
                          className="tabular-nums mt-0.5 flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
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
    </div>
  );
}
