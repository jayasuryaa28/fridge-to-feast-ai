import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { DietType, MatchResult, QuickFilter } from '../types/recipe';
import { RecipeCard } from './RecipeCard';

interface RecipeListProps {
  results: MatchResult[];
  savedIds: Set<string>;
  selectedCount: number;
  defaultDiet: 'all' | DietType;
  onOpenRecipe: (result: MatchResult) => void;
  onToggleSave: (id: string) => void;
  onGoToFridge: () => void;
}

const FILTERS: { id: QuickFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ready', label: 'Ready Now' },
  { id: 'one_away', label: '1 Item Away' },
  { id: 'quick15', label: '≤ 15 min' },
  { id: 'tamil', label: 'Tamil' },
  { id: 'bachelor', label: 'Bachelor' },
  { id: 'comfort', label: 'Comfort' },
  { id: 'healthy', label: 'Healthy' },
  { id: 'snacks', label: 'Snacks' },
  { id: 'sides', label: 'Sides' },
];

const DIET_OPTIONS: { id: 'all' | DietType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg' },
  { id: 'egg', label: 'Egg' },
  { id: 'nonveg', label: 'Non-Veg' },
];

export function RecipeList({
  results,
  savedIds,
  selectedCount,
  defaultDiet,
  onOpenRecipe,
  onToggleSave,
  onGoToFridge,
}: RecipeListProps) {
  const [filter, setFilter] = useState<QuickFilter>('all');
  const [diet, setDiet] = useState<'all' | DietType>(defaultDiet);
  const [search, setSearch] = useState('');
  const [showAllPartial, setShowAllPartial] = useState(false);
  const [visibleCount, setVisibleCount] = useState(30);

  useEffect(() => {
    setVisibleCount(30);
  }, [filter, diet, search, showAllPartial]);

  const hasFridgeSelection = selectedCount > 0;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return results.filter((r) => {
      if (diet !== 'all' && r.recipe.diet !== diet) return false;
      if (q) {
        const hay = `${r.recipe.title} ${r.recipe.subtitle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filter === 'ready') return r.tier === 'ready';
      if (filter === 'one_away') return r.tier === 'one_away';
      if (filter === 'quick15') return r.totalMinutes <= 15;
      if (filter !== 'all') return r.recipe.categories.includes(filter);

      // Hide far-off partial matches unless searching or user clicks Show all
      if (hasFridgeSelection && !showAllPartial && !q && r.tier === 'partial') return false;
      return true;
    });
  }, [results, filter, diet, search, hasFridgeSelection, showAllPartial]);

  const hiddenPartialCount = useMemo(() => {
    if (!hasFridgeSelection || filter !== 'all' || search.trim() || showAllPartial) return 0;
    return results.filter((r) => r.tier === 'partial' && (diet === 'all' || r.recipe.diet === diet)).length;
  }, [results, hasFridgeSelection, filter, search, showAllPartial, diet]);

  const readyCount = results.filter((r) => r.tier === 'ready').length;
  const oneAwayCount = results.filter((r) => r.tier === 'one_away').length;

  return (
    <div className="mx-auto max-w-lg px-4 pt-4 pb-28">
      <header className="mb-3 flex items-end justify-between gap-2">
        <div>
          <h1
            className="text-[24px] font-extrabold tracking-[-0.02em]"
            style={{ color: 'var(--ink-primary)' }}
          >
            {hasFridgeSelection ? 'Matched Recipes' : 'All Recipes'}
          </h1>
          <p className="text-[13px]" style={{ color: 'var(--ink-secondary)' }} aria-live="polite">
            {hasFridgeSelection
              ? `${readyCount} ready now · ${oneAwayCount} one item away`
              : `${results.length} authentic Indian & Tamil recipes`}
          </p>
        </div>
        <button
          type="button"
          onClick={onGoToFridge}
          className="rounded-full border px-3 py-1.5 text-[12px] font-semibold"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--accent-primary)',
          }}
        >
          {hasFridgeSelection ? `Edit (${selectedCount})` : '+ Pick items'}
        </button>
      </header>

      {/* Search recipes */}
      <div className="relative mb-3">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
          style={{ color: 'var(--ink-muted)' }}
        />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search recipe name..."
          aria-label="Search recipes"
          className="min-h-[44px] w-full rounded-xl border pl-9 pr-9 text-[14px] font-medium outline-none"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-primary)',
          }}
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            aria-label="Clear recipe search"
            className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full"
            style={{ color: 'var(--ink-muted)', backgroundColor: 'var(--bg-muted)' }}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Diet toggle segmented bar */}
      <div
        className="mb-2.5 grid grid-cols-4 gap-1 rounded-xl p-1"
        style={{ backgroundColor: 'var(--bg-muted)' }}
        role="group"
        aria-label="Dietary filter"
      >
        {DIET_OPTIONS.map((opt) => {
          const active = diet === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDiet(opt.id)}
              aria-pressed={active}
              className="min-h-[34px] rounded-lg text-[12.5px] font-bold transition"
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

      {/* Horizontal quick filter rail */}
      <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          if (!hasFridgeSelection && (f.id === 'ready' || f.id === 'one_away')) return null;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={active}
              className="shrink-0 rounded-full border px-3 py-1.5 text-[12.5px] font-semibold transition"
              style={{
                backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-surface)',
                borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                color: active ? '#FFFFFF' : 'var(--ink-secondary)',
              }}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div
          className="rounded-2xl border p-6 text-center"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <p className="text-3xl" aria-hidden="true">
            🍳
          </p>
          <p className="mt-2 text-[16px] font-bold" style={{ color: 'var(--ink-primary)' }}>
            No exact matches for this filter
          </p>
          <p className="mt-1 text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
            Try showing partial matches or adding 1–2 more veggies in your fridge.
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setDiet('all');
                setShowAllPartial(true);
              }}
              className="rounded-full px-4 py-2 text-[13px] font-bold text-white"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              Show all recipes
            </button>
            <button
              type="button"
              onClick={onGoToFridge}
              className="rounded-full border px-4 py-2 text-[13px] font-bold"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
            >
              Add items
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.slice(0, visibleCount).map((result) => (
            <RecipeCard
              key={result.recipe.id}
              result={result}
              isSaved={savedIds.has(result.recipe.id)}
              onOpen={onOpenRecipe}
              onToggleSave={onToggleSave}
              hasFridgeSelection={hasFridgeSelection}
            />
          ))}

          {filtered.length > visibleCount && (
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 30)}
              className="mt-2 w-full rounded-2xl border py-3 text-[13.5px] font-bold transition active:scale-[0.99]"
              style={{
                borderColor: 'var(--accent-primary)',
                color: 'var(--accent-primary)',
                backgroundColor: 'var(--accent-primary-soft)',
              }}
            >
              Load {Math.min(30, filtered.length - visibleCount)} more ({filtered.length - visibleCount} remaining)
            </button>
          )}

          {hiddenPartialCount > 0 && visibleCount >= filtered.length && (
            <button
              type="button"
              onClick={() => setShowAllPartial(true)}
              className="mt-2 w-full rounded-2xl border border-dashed py-3 text-[13px] font-bold transition"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-secondary)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              Show {hiddenPartialCount} more recipes (3+ items away)
            </button>
          )}
        </div>
      )}
    </div>
  );
}
