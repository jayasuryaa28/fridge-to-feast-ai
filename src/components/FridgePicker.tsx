import { ArrowRight, Check, Search, Sparkles, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CATEGORY_LABELS,
  INGREDIENTS,
  POPULAR_INGREDIENT_IDS,
} from '../data/ingredients';
import { STARTER_PRESETS } from '../data/presets';
import type { IngredientCategory, IngredientDef } from '../types/recipe';

interface FridgePickerProps {
  selectedIds: Set<string>;
  pantryIds: Set<string>;
  onToggle: (id: string) => void;
  onApplyPreset: (ids: string[]) => void;
  onClearAll: () => void;
  onViewRecipes: () => void;
  readyCount: number;
  oneAwayCount: number;
}

const CATEGORY_ORDER: IngredientCategory[] = [
  'veggies',
  'staples',
  'protein',
  'dairy',
  'herbs_spices',
  'extras',
];

function matchesQuery(item: IngredientDef, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (item.name.toLowerCase().includes(q)) return true;
  if (item.id.toLowerCase().includes(q)) return true;
  return item.synonyms.some((s) => s.toLowerCase().includes(q));
}

export function FridgePicker({
  selectedIds,
  pantryIds,
  onToggle,
  onApplyPreset,
  onClearAll,
  onViewRecipes,
  readyCount,
  oneAwayCount,
}: FridgePickerProps) {
  const [query, setQuery] = useState('');
  const [expandedCat, setExpandedCat] = useState<IngredientCategory | 'all'>('veggies');

  const selectable = useMemo(
    () => INGREDIENTS.filter((item) => !pantryIds.has(item.id)),
    [pantryIds],
  );

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    return selectable.filter((item) => matchesQuery(item, query));
  }, [query, selectable]);

  const popularItems = useMemo(
    () => selectable.filter((item) => POPULAR_INGREDIENT_IDS.includes(item.id)),
    [selectable],
  );

  const totalActionable = readyCount + oneAwayCount;

  return (
    <div className="mx-auto max-w-lg px-4 pt-4 pb-36">
      {/* Header */}
      <header className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h1
            className="text-[26px] font-extrabold leading-tight tracking-[-0.02em]"
            style={{ color: 'var(--ink-primary)' }}
          >
            What&apos;s in your fridge?
          </h1>
          <p className="mt-1 text-[14px]" style={{ color: 'var(--ink-secondary)' }}>
            Search in English, Tamil, or Hindi — e.g. <em>vengayam</em>, <em>pyaz</em>, <em>dhania</em>
          </p>
        </div>
        {selectedIds.size > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="shrink-0 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-secondary)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            Clear ({selectedIds.size})
          </button>
        )}
      </header>

      {/* Search Bar */}
      <div className="relative mb-5">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2"
          style={{ color: 'var(--ink-muted)' }}
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search onion, thakkali, paneer, maggi..."
          aria-label="Search ingredients by English, Tamil, or Hindi name"
          className="min-h-[48px] w-full rounded-2xl border pl-10 pr-10 text-[15px] font-medium outline-none transition focus:ring-2"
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
            className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full"
            style={{ color: 'var(--ink-muted)', backgroundColor: 'var(--bg-muted)' }}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Live Search Results */}
      {query.trim() ? (
        <section aria-label="Search results" className="mb-6">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-[13px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              Matches ({searchResults.length})
            </h2>
          </div>
          {searchResults.length === 0 ? (
            <div
              className="rounded-2xl border p-5 text-center"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <p className="text-[15px] font-semibold" style={{ color: 'var(--ink-primary)' }}>
                No ingredient found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
                Try another spelling or browse categories below.
              </p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {searchResults.map((item) => {
                const selected = selectedIds.has(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggle(item.id)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-[14px] font-semibold transition active:scale-95"
                    style={{
                      backgroundColor: selected ? 'var(--accent-primary)' : 'var(--bg-surface)',
                      borderColor: selected ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      color: selected ? '#FFFFFF' : 'var(--ink-primary)',
                    }}
                  >
                    <span>{item.emoji}</span>
                    <span>{item.name}</span>
                    {selected && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  </button>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Starter Baskets (especially handy when fridge is empty) */}
          <section aria-label="Starter baskets" className="mb-6">
            <div className="mb-2.5 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
              <h2 className="text-[13px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                1-Tap Starter Baskets
              </h2>
            </div>
            <div className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1">
              {STARTER_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onApplyPreset(preset.ingredientIds)}
                  className="flex min-w-[158px] shrink-0 flex-col items-start rounded-2xl border p-3 text-left transition active:scale-[0.98]"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <span className="text-xl" aria-hidden="true">
                    {preset.emoji}
                  </span>
                  <span className="mt-1.5 text-[14px] font-bold" style={{ color: 'var(--ink-primary)' }}>
                    {preset.name}
                  </span>
                  <span className="mt-0.5 text-[11px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
                    {preset.subtitle}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Popular Quick-Pick Chips */}
          <section aria-label="Common fridge staples" className="mb-6">
            <h2
              className="mb-2.5 text-[13px] font-bold uppercase tracking-wider"
              style={{ color: 'var(--ink-muted)' }}
            >
              Quick Picks
            </h2>
            <div className="flex flex-wrap gap-2">
              {popularItems.map((item) => {
                const selected = selectedIds.has(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggle(item.id)}
                    aria-pressed={selected}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13.5px] font-semibold transition active:scale-95"
                    style={{
                      backgroundColor: selected ? 'var(--accent-primary)' : 'var(--bg-surface)',
                      borderColor: selected ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      color: selected ? '#FFFFFF' : 'var(--ink-primary)',
                    }}
                  >
                    <span aria-hidden="true">{item.emoji}</span>
                    <span>{item.name}</span>
                    {selected && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Category Filter Chips + Grid */}
          <section aria-label="Browse all ingredients by category">
            <div className="mb-2.5 flex items-center justify-between">
              <h2 className="text-[13px] font-bold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                Browse by Category
              </h2>
              <button
                type="button"
                onClick={() => setExpandedCat(expandedCat === 'all' ? 'veggies' : 'all')}
                className="text-[12px] font-semibold"
                style={{ color: 'var(--accent-primary)' }}
              >
                {expandedCat === 'all' ? 'Compact view' : 'Show all'}
              </button>
            </div>

            {expandedCat !== 'all' && (
              <div className="no-scrollbar -mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-1">
                {CATEGORY_ORDER.map((cat) => {
                  const active = expandedCat === cat;
                  const count = selectable.filter((i) => i.category === cat && selectedIds.has(i.id)).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setExpandedCat(cat)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12.5px] font-semibold transition"
                      style={{
                        backgroundColor: active ? 'var(--accent-primary-soft)' : 'var(--bg-surface)',
                        borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                        color: active ? 'var(--accent-primary)' : 'var(--ink-secondary)',
                      }}
                    >
                      <span>{CATEGORY_LABELS[cat].emoji}</span>
                      <span>{CATEGORY_LABELS[cat].label.split(' ')[0]}</span>
                      {count > 0 && (
                        <span
                          className="tabular-nums rounded-full px-1.5 text-[10px] font-bold text-white"
                          style={{ backgroundColor: 'var(--accent-primary)' }}
                        >
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="space-y-4">
              {(expandedCat === 'all' ? CATEGORY_ORDER : [expandedCat]).map((cat) => {
                const items = selectable.filter((i) => i.category === cat);
                if (items.length === 0) return null;
                return (
                  <div key={cat}>
                    {expandedCat === 'all' && (
                      <h3
                        className="mb-2 flex items-center gap-1.5 text-[13px] font-bold"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        <span>{CATEGORY_LABELS[cat].emoji}</span>
                        <span>{CATEGORY_LABELS[cat].label}</span>
                      </h3>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {items.map((item) => {
                        const selected = selectedIds.has(item.id);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => onToggle(item.id)}
                            aria-pressed={selected}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13.5px] font-medium transition active:scale-95"
                            style={{
                              backgroundColor: selected ? 'var(--accent-primary)' : 'var(--bg-surface)',
                              borderColor: selected ? 'var(--accent-primary)' : 'var(--border-subtle)',
                              color: selected ? '#FFFFFF' : 'var(--ink-primary)',
                            }}
                          >
                            <span aria-hidden="true">{item.emoji}</span>
                            <span>{item.name}</span>
                            {selected && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      {/* Floating Thumb-Zone CTA */}
      {selectedIds.size > 0 && (
        <div className="fixed inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-20 px-4">
          <div className="mx-auto max-w-lg animate-slide-up">
            <button
              type="button"
              onClick={onViewRecipes}
              className="flex min-h-[52px] w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-white transition active:scale-[0.99]"
              style={{
                backgroundColor: 'var(--accent-primary)',
                boxShadow: 'var(--shadow-float)',
              }}
              aria-live="polite"
            >
              <div>
                <p className="text-[14.5px] font-extrabold leading-tight">
                  {totalActionable > 0
                    ? `See ${readyCount > 0 ? `${readyCount} ready` : `${oneAwayCount} close`}${readyCount > 0 && oneAwayCount > 0 ? ` + ${oneAwayCount} near` : ''} recipes`
                    : 'Browse closest recipes'}
                </p>
                <p className="text-[11.5px] font-medium text-white/85">
                  {selectedIds.size} item{selectedIds.size > 1 ? 's' : ''} in fridge · pantry staples included
                </p>
              </div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <ArrowRight className="h-4.5 w-4.5" />
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
