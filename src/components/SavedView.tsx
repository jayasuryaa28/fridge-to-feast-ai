import { Bookmark } from 'lucide-react';
import type { AppLanguage, UIStrings } from '../i18n/ui';
import type { MatchResult } from '../types/recipe';
import { RecipeCard } from './RecipeCard';

interface SavedViewProps {
  results: MatchResult[];
  savedIds: Set<string>;
  hasFridgeSelection: boolean;
  onOpenRecipe: (result: MatchResult) => void;
  onToggleSave: (id: string) => void;
  onBrowseRecipes: () => void;
  lang: AppLanguage;
  t: UIStrings;
}

export function SavedView({
  results,
  savedIds,
  hasFridgeSelection,
  onOpenRecipe,
  onToggleSave,
  onBrowseRecipes,
  lang,
  t,
}: SavedViewProps) {
  const savedResults = results.filter((r) => savedIds.has(r.recipe.id));

  return (
    <div className="mx-auto max-w-lg px-4 pt-3 pb-8">
      <header className="mb-4">
        <h1
          className="text-[24px] font-extrabold tracking-[-0.02em]"
          style={{ color: 'var(--ink-primary)' }}
        >
          {t.savedTitle}
        </h1>
        <p className="text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
          {t.savedSubtitle}
        </p>
      </header>

      {savedResults.length === 0 ? (
        <div
          className="rounded-2xl border p-8 text-center"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <span
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-full"
            style={{ backgroundColor: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}
          >
            <Bookmark className="h-6 w-6" />
          </span>
          <p className="mt-3 text-[16px] font-bold" style={{ color: 'var(--ink-primary)' }}>
            {t.noBookmarks}
          </p>
          <p className="mt-1 text-[13.5px]" style={{ color: 'var(--ink-secondary)' }}>
            {t.noBookmarksHint}
          </p>
          <button
            type="button"
            onClick={onBrowseRecipes}
            className="mt-4 rounded-full px-5 py-2.5 text-[13.5px] font-bold text-white"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          >
            {t.exploreRecipes}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {savedResults.map((result) => (
            <RecipeCard
              key={result.recipe.id}
              result={result}
              isSaved
              onOpen={onOpenRecipe}
              onToggleSave={onToggleSave}
              hasFridgeSelection={hasFridgeSelection}
              lang={lang}
              t={t}
            />
          ))}
        </div>
      )}
    </div>
  );
}
