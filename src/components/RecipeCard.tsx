import { Bookmark, Clock, Repeat2, ShoppingBag } from 'lucide-react';
import { getRecipeSubtitle, getRecipeTitle } from '../i18n/recipeText';
import type { AppLanguage, UIStrings } from '../i18n/ui';
import type { MatchResult } from '../types/recipe';
import { DietDot } from './DietDot';

interface RecipeCardProps {
  result: MatchResult;
  isSaved: boolean;
  onOpen: (result: MatchResult) => void;
  onToggleSave: (id: string) => void;
  hasFridgeSelection: boolean;
  lang: AppLanguage;
  t: UIStrings;
}

export function RecipeCard({
  result,
  isSaved,
  onOpen,
  onToggleSave,
  hasFridgeSelection,
  lang,
  t,
}: RecipeCardProps) {
  const { recipe, tier, matchPercent, missingCore, substitutedCore, totalMinutes } = result;
  const title = getRecipeTitle(recipe, lang);
  const subtitle = getRecipeSubtitle(recipe, lang);

  const badge = (() => {
    if (!hasFridgeSelection) return null;
    if (tier === 'ready') {
      return {
        text: t.readyNow,
        bg: 'var(--status-ready-soft)',
        color: 'var(--status-ready)',
      };
    }
    if (tier === 'one_away') {
      return {
        text: t.oneItemAway,
        bg: 'var(--status-near-soft)',
        color: 'var(--status-near)',
      };
    }
    return {
      text: `${matchPercent}%`,
      bg: 'var(--bg-muted)',
      color: 'var(--ink-secondary)',
    };
  })();

  return (
    <article
      className="group relative flex flex-col rounded-2xl border transition active:scale-[0.99]"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <div className="flex items-start gap-3.5 p-3.5">
        <button
          type="button"
          onClick={() => onOpen(result)}
          className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-2xl text-[34px] shadow-inner transition-transform group-hover:scale-[1.03]"
          style={{ backgroundColor: recipe.accentBg }}
          aria-label={`Open ${title}`}
        >
          <span aria-hidden="true">{recipe.emoji}</span>
        </button>

        <div className="min-w-0 flex-1 pr-8">
          <div className="mb-1 flex flex-wrap items-center gap-1.5">
            {badge && (
              <span
                className="tabular-nums inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-bold"
                style={{ backgroundColor: badge.bg, color: badge.color }}
              >
                {badge.text}
              </span>
            )}
            <DietDot diet={recipe.diet} />
            <span
              className="tabular-nums inline-flex items-center gap-1 text-[11.5px] font-semibold"
              style={{ color: 'var(--ink-muted)' }}
            >
              <Clock className="h-3 w-3" />
              {totalMinutes} min
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpen(result)}
            className="block w-full text-left"
          >
            <h3
              className="truncate text-[15.5px] font-extrabold leading-snug tracking-[-0.01em]"
              style={{ color: 'var(--ink-primary)' }}
            >
              {title}
            </h3>
            <p
              className="mt-0.5 line-clamp-1 text-[12.5px]"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {subtitle}
            </p>
          </button>

          <div
            className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] font-medium"
            style={{ color: 'var(--ink-muted)' }}
          >
            <span>{recipe.difficulty}</span>
            <span>•</span>
            <span>{recipe.baseServings} serv</span>
            {substitutedCore.length > 0 && hasFridgeSelection && (
              <span
                className="inline-flex items-center gap-1 font-semibold"
                style={{ color: 'var(--status-ready)' }}
              >
                <Repeat2 className="h-3 w-3" />
                {t.swap} {substitutedCore[0].substituteUsed?.name}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(recipe.id)}
          aria-label={isSaved ? `Remove ${title} from saved` : `Save ${title}`}
          aria-pressed={isSaved}
          className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full transition active:scale-90"
          style={{ color: isSaved ? 'var(--accent-primary)' : 'var(--ink-muted)' }}
        >
          <Bookmark className="h-4.5 w-4.5" fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      {hasFridgeSelection && missingCore.length > 0 && (
        <button
          type="button"
          onClick={() => onOpen(result)}
          className="flex items-center gap-1.5 rounded-b-2xl border-t px-3.5 py-2 text-left text-[12px] font-medium"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: tier === 'one_away' ? 'var(--status-near-soft)' : 'var(--bg-muted)',
            color: tier === 'one_away' ? 'var(--status-near)' : 'var(--ink-secondary)',
          }}
        >
          <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">
            <strong>{t.missing}</strong>{' '}
            {missingCore
              .slice(0, 3)
              .map((m) => m.name)
              .join(', ')}
            {missingCore.length > 3 ? ` +${missingCore.length - 3}` : ''}
          </span>
        </button>
      )}
    </article>
  );
}
