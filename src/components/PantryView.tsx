import { Check, MessageCircle, Moon, RotateCcw, Sun, Volume2, VolumeX } from 'lucide-react';
import { DEFAULT_STAPLE_IDS, INGREDIENT_MAP } from '../data/ingredients';
import { useVoiceChef } from '../hooks/useVoiceChef';
import { LANGUAGE_OPTIONS, type AppLanguage, type UIStrings } from '../i18n/ui';
import type { DietType } from '../types/recipe';

interface PantryViewProps {
  pantryIds: Set<string>;
  darkMode: boolean;
  defaultDiet: 'all' | DietType;
  lang: AppLanguage;
  t: UIStrings;
  onTogglePantry: (id: string) => void;
  onResetPantry: () => void;
  onToggleDarkMode: () => void;
  onChangeDefaultDiet: (diet: 'all' | DietType) => void;
  onChangeLang: (lang: AppLanguage) => void;
}

const PANTRY_CANDIDATES = [
  ...DEFAULT_STAPLE_IDS,
  'garam_masala',
  'coriander_powder',
  'asafoetida',
  'ghee',
  'tamarind',
  'curry_leaves',
];

export function PantryView({
  pantryIds,
  darkMode,
  defaultDiet,
  lang,
  t,
  onTogglePantry,
  onResetPantry,
  onToggleDarkMode,
  onChangeDefaultDiet,
  onChangeLang,
}: PantryViewProps) {
  const voice = useVoiceChef();

  const handleTestVoice = () => {
    if (voice.speaking) {
      voice.stop();
      return;
    }
    const sampleEn = 'Hi! I am your cooking assistant. First warm oil in a pan for 30 seconds, then add onion and cook gently.';
    const sampleTa = 'வணக்கம்! நான் உங்கள் சமையல் உதவியாளர். முதலில் வாணலியில் எண்ணெய் ஊற்றி 30 விநாடி சூடாக்கவும், பிறகு வெங்காயம் சேர்த்து வதக்கவும்.';
    const sampleTl = 'Hi! First pan la ennai oothi 30 seconds warm pannunga, aprm vengayam pottu vadhakkunga.';
    voice.speak(
      lang === 'ta' ? sampleTa : lang === 'tanglish' ? sampleTl : sampleEn,
      lang,
      sampleTa,
    );
  };

  return (
    <div className="mx-auto max-w-lg px-4 pt-3 pb-8">
      <header className="mb-5">
        <h1
          className="text-[24px] font-extrabold tracking-[-0.02em]"
          style={{ color: 'var(--ink-primary)' }}
        >
          {t.pantryTitle}
        </h1>
        <p className="text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
          {t.pantrySubtitle}
        </p>
      </header>

      {/* Language selector */}
      <section
        className="mb-5 rounded-2xl border p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <h2 className="mb-2.5 text-[14px] font-bold" style={{ color: 'var(--ink-primary)' }}>
          {t.languageLabel}
        </h2>
        <div
          className="grid grid-cols-3 gap-1 rounded-xl p-1"
          style={{ backgroundColor: 'var(--bg-muted)' }}
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = lang === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLang(opt.id)}
                className="min-h-[38px] rounded-lg text-[13px] font-bold transition"
                style={{
                  backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                  color: active ? 'var(--accent-primary)' : 'var(--ink-secondary)',
                  boxShadow: active ? 'var(--shadow-card)' : 'none',
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Voice AI Settings & Test Panel */}
      {voice.supported && (
        <section
          className="mb-5 rounded-2xl border p-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[14px] font-bold" style={{ color: 'var(--ink-primary)' }}>
                Voice AI Chef Settings
              </h2>
              <p className="text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                Pick your device&apos;s best female voice &amp; tune tone
              </p>
            </div>
            <button
              type="button"
              onClick={handleTestVoice}
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full px-3 text-[12px] font-bold text-white"
              style={{ backgroundColor: voice.speaking ? '#DC2626' : 'var(--accent-primary)' }}
            >
              {voice.speaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              <span>{voice.speaking ? 'Stop' : 'Test'}</span>
            </button>
          </div>

          <label className="mb-1 block text-[12px] font-semibold" style={{ color: 'var(--ink-secondary)' }}>
            Device Voice
          </label>
          <select
            value={voice.selectedVoiceURI}
            onChange={(e) => voice.setSelectedVoiceURI(e.target.value)}
            className="mb-3 min-h-[42px] w-full rounded-xl border px-3 text-[13px] font-medium outline-none"
            style={{
              backgroundColor: 'var(--bg-muted)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <option value="">Auto (Best Female Voice)</option>
            {voice.voices
              .filter((v) => v.lang.toLowerCase().startsWith('en') || v.lang.toLowerCase().startsWith('ta'))
              .map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))}
          </select>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 flex justify-between text-[11.5px] font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                <span>Pitch</span>
                <span className="tabular-nums">{voice.pitch.toFixed(2)}</span>
              </label>
              <input
                type="range"
                min="0.80"
                max="1.25"
                step="0.02"
                value={voice.pitch}
                onChange={(e) => voice.setPitch(Number(e.target.value))}
                className="w-full accent-[#C95B12]"
              />
            </div>
            <div>
              <label className="mb-1 flex justify-between text-[11.5px] font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                <span>Speed</span>
                <span className="tabular-nums">{voice.rate.toFixed(2)}x</span>
              </label>
              <input
                type="range"
                min="0.75"
                max="1.15"
                step="0.02"
                value={voice.rate}
                onChange={(e) => voice.setRate(Number(e.target.value))}
                className="w-full accent-[#C95B12]"
              />
            </div>
          </div>

          {!voice.hasNeuralVoice && (
            <p
              className="mt-3 rounded-xl p-2.5 text-[11.5px] leading-snug"
              style={{ backgroundColor: 'var(--status-near-soft)', color: 'var(--status-near)' }}
            >
              <strong>Tip:</strong> Your current browser only has older robotic voices. For a natural, sweet young female voice (free, no API key), open this site in <strong>Microsoft Edge</strong> (<em>Neerja / Pallavi Natural</em>) or <strong>Android Chrome</strong>.
            </p>
          )}
        </section>
      )}

      {/* Assumed Pantry Staples */}
      <section
        className="mb-5 rounded-2xl border p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-[14px] font-bold" style={{ color: 'var(--ink-primary)' }}>
            Assumed Pantry Staples ({pantryIds.size})
          </h2>
          <button
            type="button"
            onClick={onResetPantry}
            className="inline-flex items-center gap-1 text-[12px] font-semibold"
            style={{ color: 'var(--accent-primary)' }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset defaults
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {PANTRY_CANDIDATES.map((id) => {
            const def = INGREDIENT_MAP[id];
            if (!def) return null;
            const active = pantryIds.has(id);
            return (
              <button
                key={id}
                type="button"
                onClick={() => onTogglePantry(id)}
                aria-pressed={active}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-semibold transition active:scale-95"
                style={{
                  backgroundColor: active ? 'var(--status-ready-soft)' : 'var(--bg-muted)',
                  borderColor: active ? 'var(--status-ready)' : 'var(--border-subtle)',
                  color: active ? 'var(--status-ready)' : 'var(--ink-secondary)',
                }}
              >
                <span>{def.emoji}</span>
                <span>{def.name}</span>
                {active && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-[12px]" style={{ color: 'var(--ink-muted)' }}>
          Onion, tomato, garlic, and ginger stay selectable in the Fridge tab so you get exact matches.
        </p>
      </section>

      {/* Display & Diet Defaults */}
      <section
        className="mb-6 space-y-4 rounded-2xl border p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-[14px] font-bold" style={{ color: 'var(--ink-primary)' }}>
              Late-Night Cook Mode
            </h2>
            <p className="text-[12px]" style={{ color: 'var(--ink-muted)' }}>
              Switch between warm light &amp; cozy dark theme
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label="Toggle dark mode"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-bold transition"
            style={{
              backgroundColor: darkMode ? 'var(--accent-primary)' : 'var(--bg-muted)',
              borderColor: darkMode ? 'var(--accent-primary)' : 'var(--border-subtle)',
              color: darkMode ? '#FFFFFF' : 'var(--ink-primary)',
            }}
          >
            {darkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            <span>{darkMode ? 'Dark' : 'Light'}</span>
          </button>
        </div>

        <div className="border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
          <h2 className="mb-2 text-[14px] font-bold" style={{ color: 'var(--ink-primary)' }}>
            Default Diet Filter
          </h2>
          <div
            className="grid grid-cols-4 gap-1 rounded-xl p-1"
            style={{ backgroundColor: 'var(--bg-muted)' }}
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'veg', label: 'Veg' },
                { id: 'egg', label: 'Egg' },
                { id: 'nonveg', label: 'Non-Veg' },
              ] as const
            ).map((opt) => {
              const active = defaultDiet === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeDefaultDiet(opt.id)}
                  className="min-h-[36px] rounded-lg text-[12.5px] font-bold transition"
                  style={{
                    backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                    color: active ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                    boxShadow: active ? 'var(--shadow-card)' : 'none',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* About & Attribution Footer */}
      <footer
        className="rounded-2xl border p-4 text-center"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <p className="text-[13px] font-bold" style={{ color: 'var(--ink-primary)' }}>
          Fridge to Feast · 100% Offline-Ready
        </p>
        <p className="mt-1 text-[12px]" style={{ color: 'var(--ink-secondary)' }}>
          Built by <strong>JAYASURYA.ERA</strong> (@jayasurya.era)
        </p>
        <a
          href="https://wa.me/919042489937?text=Hi%20Jayasurya!%20I%20saw%20Fridge%20to%20Feast%20and%20would%20love%20to%20discuss%20a%20custom%20web%20or%20AI%20app."
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[12px] font-bold transition hover:opacity-90"
          style={{
            backgroundColor: 'var(--status-ready-soft)',
            borderColor: 'var(--status-ready)',
            color: 'var(--status-ready)',
          }}
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Need a custom web or AI app? → WhatsApp +91 9042489937</span>
        </a>
      </footer>
    </div>
  );
}
