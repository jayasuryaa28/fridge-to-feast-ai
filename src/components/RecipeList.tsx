import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { FUSION_RECIPE_COUNT, queryFusionRecipes } from '../data/recipes_fusion_100k';
import { MILLION_EXTRA_COUNT, queryMillionRecipes } from '../data/recipes_million';
import { WORLD_RECIPE_COUNT, queryWorldRecipes } from '../data/recipes_world_100k';
import type { AppLanguage, UIStrings } from '../i18n/ui';
import type { DietType, MatchResult, QuickFilter } from '../types/recipe';
import { RecipeCard } from './RecipeCard';

interface RecipeListProps {
  results: MatchResult[];
  savedIds: Set<string>;
  selectedIds: Set<string>;
  pantryIds: Set<string>;
  selectedCount: number;
  defaultDiet: 'all' | DietType;
  onOpenRecipe: (result: MatchResult) => void;
  onToggleSave: (id: string) => void;
  onGoToFridge: () => void;
  lang: AppLanguage;
  t: UIStrings;
}

export function RecipeList({
  results,
  savedIds,
  selectedIds,
  pantryIds,
  selectedCount,
  defaultDiet,
  onOpenRecipe,
  onToggleSave,
  onGoToFridge,
  lang,
  t,
}: RecipeListProps) {
  const [filter, setFilter] = useState<QuickFilter>('all');
  const [diet, setDiet] = useState<'all' | DietType>(defaultDiet);
  const [cuisine, setCuisine] = useState<string>('');
  const [search, setSearch] = useState('');
  const [showAllPartial, setShowAllPartial] = useState(false);
  const [visibleCount, setVisibleCount] = useState(30);

  useEffect(() => {
    setVisibleCount(30);
  }, [filter, diet, cuisine, search, showAllPartial]);

  const WORLD_PILLS = [
    { id: '', en: 'All World', ta: 'எல்லாம்', tl: 'All' },
    { id: 'south indian', en: 'South Indian', ta: 'தென்னிந்தியா', tl: 'South Indian' },
    { id: 'north indian', en: 'North Indian', ta: 'வட இந்தியா', tl: 'North Indian' },
    { id: 'bengali', en: 'Bengali', ta: 'பெங்காலி', tl: 'Bengali' },
    { id: 'chinese', en: 'Chinese', ta: 'சைனீஸ்', tl: 'Chinese' },
    { id: 'japanese', en: 'Japanese', ta: 'ஜப்பானீஸ்', tl: 'Japanese' },
    { id: 'korean', en: 'Korean', ta: 'கொரியன்', tl: 'Korean' },
    { id: 'thai', en: 'Thai', ta: 'தாய்', tl: 'Thai' },
    { id: 'italian', en: 'Italian', ta: 'இத்தாலியன்', tl: 'Italian' },
    { id: 'french', en: 'French', ta: 'பிரெஞ்சு', tl: 'French' },
    { id: 'american', en: 'American', ta: 'அமெரிக்கன்', tl: 'American' },
    { id: 'mexican', en: 'Mexican', ta: 'மெக்சிகன்', tl: 'Mexican' },
    { id: 'turkish', en: 'Turkish', ta: 'துருக்கிஷ்', tl: 'Turkish' },
  ];

  const FILTERS: { id: QuickFilter; label: string }[] = [
    { id: 'all', label: t.filterAll },
    { id: 'ready', label: t.filterReady },
    { id: 'one_away', label: t.filterOneAway },
    { id: 'quick15', label: t.filterQuick15 },
    { id: 'tamil', label: t.filterTamil },
    { id: 'bachelor', label: t.filterBachelor },
    { id: 'comfort', label: t.filterComfort },
    { id: 'healthy', label: t.filterHealthy },
    { id: 'snacks', label: t.filterSnacks },
    { id: 'sides', label: t.filterSides },
  ];

  const DIET_OPTIONS: { id: 'all' | DietType; label: string }[] = [
    { id: 'all', label: t.dietAll },
    { id: 'veg', label: t.dietVeg },
    { id: 'egg', label: t.dietEgg },
    { id: 'nonveg', label: t.dietNonVeg },
  ];

  const hasFridgeSelection = selectedCount > 0;

  const effectiveQuery = useMemo(
    () => [cuisine, search.trim()].filter(Boolean).join(' ').trim(),
    [cuisine, search],
  );

  const worldHits = useMemo(() => {
    if (filter !== 'all' && filter !== 'ready' && filter !== 'one_away' && filter !== 'quick15') return [];
    const w = queryWorldRecipes(selectedIds, pantryIds, effectiveQuery, diet, cuisine ? 60 : 40);
    const f = queryFusionRecipes(selectedIds, pantryIds, effectiveQuery, diet, cuisine ? 20 : 25);
    const m = queryMillionRecipes(selectedIds, pantryIds, effectiveQuery, diet, cuisine ? 60 : 40);
    return [...m, ...w, ...f];
  }, [selectedIds, pantryIds, effectiveQuery, cuisine, diet, filter]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const core = cuisine
      ? results.filter((r) => {
          if (diet !== 'all' && r.recipe.diet !== diet) return false;
          const hay = `${r.recipe.title} ${r.recipe.titleTa ?? ''} ${r.recipe.titleTanglish ?? ''} ${r.recipe.subtitle} ${r.recipe.categories.join(' ')}`.toLowerCase();
          if (cuisine === 'south indian') return r.recipe.categories.includes('tamil') && (!q || hay.includes(q));
          if (cuisine === 'north indian') return r.recipe.categories.includes('comfort') && !r.recipe.categories.includes('tamil') && (!q || hay.includes(q));
          return hay.includes(cuisine) && (!q || hay.includes(q));
        })
      : results.filter((r) => {
          if (diet !== 'all' && r.recipe.diet !== diet) return false;
          if (q) {
            const hay = `${r.recipe.title} ${r.recipe.titleTa ?? ''} ${r.recipe.titleTanglish ?? ''} ${r.recipe.subtitle}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          if (filter === 'ready') return r.tier === 'ready';
          if (filter === 'one_away') return r.tier === 'one_away';
          if (filter === 'quick15') return r.totalMinutes <= 15;
          if (filter !== 'all') return r.recipe.categories.includes(filter);

          if (hasFridgeSelection && !showAllPartial && !q && r.tier === 'partial') return false;
          return true;
        });

    const filteredWorld = worldHits.filter((r) => {
      if (filter === 'ready') return r.tier === 'ready';
      if (filter === 'one_away') return r.tier === 'one_away';
      if (filter === 'quick15') return r.totalMinutes <= 15;
      return true;
    });

    return q || cuisine ? [...filteredWorld, ...core] : [...core, ...filteredWorld];
  }, [results, worldHits, filter, diet, cuisine, search, hasFridgeSelection, showAllPartial]);

  const totalCatalogCount =
    results.length + WORLD_RECIPE_COUNT + FUSION_RECIPE_COUNT + MILLION_EXTRA_COUNT;

  const hiddenPartialCount = useMemo(() => {
    if (!hasFridgeSelection || filter !== 'all' || search.trim() || showAllPartial) return 0;
    return results.filter((r) => r.tier === 'partial' && (diet === 'all' || r.recipe.diet === diet)).length;
  }, [results, hasFridgeSelection, filter, search, showAllPartial, diet]);

  const readyCount = results.filter((r) => r.tier === 'ready').length;
  const oneAwayCount = results.filter((r) => r.tier === 'one_away').length;

  return (
    <div className="mx-auto max-w-lg px-4 pt-3 pb-8">
      <header className="mb-3 flex items-end justify-between gap-2">
        <div>
          <h1
            className="text-[24px] font-extrabold tracking-[-0.02em]"
            style={{ color: 'var(--ink-primary)' }}
          >
            {hasFridgeSelection ? t.matchedRecipes : t.allRecipes}
          </h1>
          <p className="text-[13px] tabular-nums" style={{ color: 'var(--ink-secondary)' }} aria-live="polite">
            {hasFridgeSelection
              ? `${readyCount.toLocaleString()} ${t.filterReady.toLowerCase()} · ${oneAwayCount.toLocaleString()} ${t.filterOneAway.toLowerCase()} · ${totalCatalogCount.toLocaleString()} total`
              : `${totalCatalogCount.toLocaleString()} recipes (India · World · EN/தமிழ்/Tanglish)`}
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
          {hasFridgeSelection ? `${t.edit} (${selectedCount})` : t.pickItems}
        </button>
      </header>

      <div className="relative mb-3">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
          style={{ color: 'var(--ink-muted)' }}
        />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t.searchRecipePlaceholder}
          aria-label={t.searchRecipePlaceholder}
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
              className="min-h-[34px] rounded-lg text-[12px] font-bold transition"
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

      {/* World Cuisine Category Rail */}
      <div className="no-scrollbar -mx-4 mb-2 flex gap-1.5 overflow-x-auto px-4 pb-1" role="group" aria-label="World cuisines">
        {WORLD_PILLS.map((wp) => {
          const active = cuisine === wp.id;
          return (
            <button
              key={wp.id || 'all-world'}
              type="button"
              onClick={() => setCuisine(wp.id)}
              aria-pressed={active}
              className="shrink-0 rounded-full border px-3 py-1.5 text-[11.5px] font-bold transition"
              style={{
                backgroundColor: active ? 'var(--status-ready)' : 'var(--bg-surface)',
                borderColor: active ? 'var(--status-ready)' : 'var(--border-subtle)',
                color: active ? '#FFFFFF' : 'var(--ink-primary)',
              }}
            >
              {lang === 'ta' ? wp.ta : lang === 'tanglish' ? wp.tl : wp.en}
            </button>
          );
        })}
      </div>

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
              className="shrink-0 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition"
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

      {filtered.length === 0 ? (
        <div
          className="rounded-2xl border p-6 text-center"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <p className="text-3xl" aria-hidden="true">🍳</p>
          <p className="mt-2 text-[16px] font-bold" style={{ color: 'var(--ink-primary)' }}>
            {t.noExactMatches}
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setDiet('all');
                setCuisine('');
                setShowAllPartial(true);
              }}
              className="rounded-full px-4 py-2 text-[13px] font-bold text-white"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              {t.showAllRecipes}
            </button>
            <button
              type="button"
              onClick={onGoToFridge}
              className="rounded-full border px-4 py-2 text-[13px] font-bold"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-primary)' }}
            >
              {t.addItems}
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
              lang={lang}
              t={t}
            />
          ))}

          {filtered.length > visibleCount && (
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 30)}
              className="tabular-nums mt-2 w-full rounded-2xl border py-3 text-[13.5px] font-bold transition active:scale-[0.99]"
              style={{
                borderColor: 'var(--accent-primary)',
                color: 'var(--accent-primary)',
                backgroundColor: 'var(--accent-primary-soft)',
              }}
            >
              {t.loadMore} {Math.min(30, filtered.length - visibleCount)} ({(filtered.length - visibleCount).toLocaleString()} {t.remaining})
            </button>
          )}

          {hiddenPartialCount > 0 && visibleCount >= filtered.length && (
            <button
              type="button"
              onClick={() => setShowAllPartial(true)}
              className="tabular-nums mt-2 w-full rounded-2xl border border-dashed py-3 text-[13px] font-bold transition"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-secondary)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              {t.showAllRecipes} (+{hiddenPartialCount.toLocaleString()})
            </button>
          )}
        </div>
      )}
    </div>
  );
}
