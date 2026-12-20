import {
  Bookmark,
  Check,
  ChefHat,
  Clock,
  Minus,
  Plus,
  Repeat2,
  Share2,
  ShoppingBag,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useVoiceChef } from '../hooks/useVoiceChef';
import { getRecipeSubtitle, getRecipeTitle, getStepText } from '../i18n/recipeText';
import type { AppLanguage, UIStrings } from '../i18n/ui';
import type { IngredientMatchStatus, MatchResult } from '../types/recipe';
import { formatScaledAmount } from '../utils/scale';
import {
  buildMissingItemsWhatsAppText,
  buildWhatsAppRecipeText,
  openWhatsApp,
} from '../utils/share';
import { DietDot } from './DietDot';

interface RecipeSheetProps {
  result: MatchResult;
  isSaved: boolean;
  lang: AppLanguage;
  t: UIStrings;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onStartCook: (result: MatchResult, servings: number) => void;
  onAddIngredientToFridge: (ingredientId: string) => void;
}

export function RecipeSheet({
  result,
  isSaved,
  lang,
  t,
  onClose,
  onToggleSave,
  onStartCook,
  onAddIngredientToFridge,
}: RecipeSheetProps) {
  const { recipe, totalMinutes, missingCore, fridgeCore, pantryCore, substitutedCore, optionalItems } =
    result;
  const title = getRecipeTitle(recipe, lang);
  const subtitle = getRecipeSubtitle(recipe, lang);
  const [servings, setServings] = useState(recipe.baseServings);
  const voice = useVoiceChef();

  const handleClose = () => {
    voice.stop();
    onClose();
  };

  useEffect(() => {
    setServings(recipe.baseServings);
  }, [recipe.id, recipe.baseServings]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const renderRow = (entry: IngredientMatchStatus, accent: 'green' | 'amber' | 'muted' | 'red') => {
    const qty = formatScaledAmount(
      entry.item.amount,
      entry.item.unit,
      recipe.baseServings,
      servings,
      entry.item.scalable,
      entry.item.roundMode,
      entry.item.dampenAbove4,
    );

    const pillStyle =
      accent === 'green'
        ? { color: 'var(--status-ready)', bg: 'var(--status-ready-soft)' }
        : accent === 'amber'
          ? { color: 'var(--status-near)', bg: 'var(--status-near-soft)' }
          : accent === 'red'
            ? { color: 'var(--status-near)', bg: 'var(--status-near-soft)' }
            : { color: 'var(--ink-muted)', bg: 'var(--bg-muted)' };

    return (
      <li
        key={`${entry.item.ingredientId}-${entry.status}`}
        className="flex items-start justify-between gap-3 rounded-xl px-3 py-2.5"
        style={{ backgroundColor: 'var(--bg-muted)' }}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[15px]" aria-hidden="true">
              {entry.emoji}
            </span>
            <span className="text-[14.5px] font-semibold" style={{ color: 'var(--ink-primary)' }}>
              {entry.name}
            </span>
            {entry.item.optional && (
              <span
                className="rounded-full px-1.5 py-0.5 text-[10px] font-semibold"
                style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--ink-muted)' }}
              >
                optional
              </span>
            )}
          </div>
          {entry.substituteUsed && (
            <p
              className="mt-1 inline-flex items-center gap-1 text-[12px] font-semibold"
              style={{ color: 'var(--status-ready)' }}
            >
              <Repeat2 className="h-3.5 w-3.5" />
              Using {entry.substituteUsed.name} — {entry.substituteUsed.note}
            </p>
          )}
          {entry.status === 'missing' && (
            <button
              type="button"
              onClick={() => onAddIngredientToFridge(entry.item.ingredientId)}
              className="mt-1.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-bold"
              style={{ backgroundColor: pillStyle.bg, color: pillStyle.color }}
            >
              <Plus className="h-3 w-3" /> {t.iHaveThis}
            </button>
          )}
        </div>
        <span
          className="tabular-nums shrink-0 pt-0.5 text-[13.5px] font-bold"
          style={{ color: 'var(--ink-secondary)' }}
        >
          {qty}
        </span>
      </li>
    );
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center sheet-backdrop sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-sheet-title"
      onClick={handleClose}
    >
      <div
        className="animate-slide-up relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl"
        style={{ backgroundColor: 'var(--bg-surface)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-start gap-3.5 border-b px-5 pt-5 pb-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-[32px]"
            style={{ backgroundColor: recipe.accentBg }}
            aria-hidden="true"
          >
            {recipe.emoji}
          </div>
          <div className="min-w-0 flex-1 pr-6">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <DietDot diet={recipe.diet} showLabel />
              <span
                className="tabular-nums inline-flex items-center gap-1 text-[12px] font-semibold"
                style={{ color: 'var(--ink-muted)' }}
              >
                <Clock className="h-3.5 w-3.5" />
                {totalMinutes} min ({recipe.prepMinutes}p + {recipe.cookMinutes}c)
              </span>
            </div>
            <h2
              id="recipe-sheet-title"
              className="text-[20px] font-extrabold leading-tight tracking-[-0.02em]"
              style={{ color: 'var(--ink-primary)' }}
            >
              {title}
            </h2>
            <p className="mt-0.5 text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
              {subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close recipe details"
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full"
            style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-secondary)' }}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 pb-6">
          {/* Serving scaler */}
          <div
            className="mb-5 flex items-center justify-between rounded-2xl px-4 py-3"
            style={{ backgroundColor: 'var(--bg-muted)' }}
          >
            <div>
              <p className="text-[13px] font-bold" style={{ color: 'var(--ink-primary)' }}>
                {t.servings}
              </p>
              <p className="text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                {t.quantitiesScale}
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setServings((s) => Math.max(1, s - 1))}
                aria-label="Decrease servings"
                className="flex h-9 w-9 items-center justify-center rounded-full border active:scale-90"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span
                className="tabular-nums w-6 text-center text-[16px] font-extrabold"
                style={{ color: 'var(--ink-primary)' }}
              >
                {servings}
              </span>
              <button
                type="button"
                onClick={() => setServings((s) => Math.min(8, s + 1))}
                aria-label="Increase servings"
                className="flex h-9 w-9 items-center justify-center rounded-full border active:scale-90"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Missing section */}
          {missingCore.length > 0 && (
            <section className="mb-5">
              <div className="mb-2 flex items-center justify-between">
                <h3
                  className="flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-wider"
                  style={{ color: 'var(--status-near)' }}
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Missing ({missingCore.length})
                </h3>
                <button
                  type="button"
                  onClick={() => openWhatsApp(buildMissingItemsWhatsAppText(result))}
                  className="text-[12px] font-bold"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Send list to WhatsApp
                </button>
              </div>
              <ul className="space-y-2">
                {missingCore.map((entry) => renderRow(entry, 'red'))}
              </ul>
            </section>
          )}

          {/* In Fridge & Substitutes */}
          {(fridgeCore.length > 0 || substitutedCore.length > 0) && (
            <section className="mb-5">
              <h3
                className="mb-2 flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-wider"
                style={{ color: 'var(--status-ready)' }}
              >
                <Check className="h-3.5 w-3.5" />
                In Your Fridge ({fridgeCore.length + substitutedCore.length})
              </h3>
              <ul className="space-y-2">
                {fridgeCore.map((entry) => renderRow(entry, 'green'))}
                {substitutedCore.map((entry) => renderRow(entry, 'amber'))}
              </ul>
            </section>
          )}

          {/* Assumed Pantry */}
          {pantryCore.length > 0 && (
            <section className="mb-5">
              <h3
                className="mb-2 text-[12.5px] font-bold uppercase tracking-wider"
                style={{ color: 'var(--ink-muted)' }}
              >
                Assumed Pantry Staples ({pantryCore.length})
              </h3>
              <ul className="space-y-2">
                {pantryCore.map((entry) => renderRow(entry, 'muted'))}
              </ul>
            </section>
          )}

          {/* Optional */}
          {optionalItems.length > 0 && (
            <section className="mb-5">
              <h3
                className="mb-2 text-[12.5px] font-bold uppercase tracking-wider"
                style={{ color: 'var(--ink-muted)' }}
              >
                Optional / Garnish
              </h3>
              <ul className="space-y-2">
                {optionalItems.map((entry) => renderRow(entry, entry.status === 'optional_have' ? 'green' : 'muted'))}
              </ul>
            </section>
          )}

          {/* Quick Preview of Steps */}
          <section>
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <h3
                className="text-[12.5px] font-bold uppercase tracking-wider"
                style={{ color: 'var(--ink-muted)' }}
              >
                {t.steps} ({recipe.steps.length})
              </h3>
              {voice.supported && (
                <button
                  type="button"
                  onClick={() => {
                    if (voice.speaking) {
                      voice.stop();
                    } else {
                      const full = recipe.steps
                        .map((s, idx) => `${lang === 'ta' ? `படி ${idx + 1}` : `Step ${idx + 1}`}. ${getStepText(s, lang)}`)
                        .join(' ');
                      const fullTa = recipe.steps
                        .map((s, idx) => `படி ${idx + 1}. ${getStepText(s, 'ta')}`)
                        .join(' ');
                      voice.speak(`${title}. ${full}`, lang, `${getRecipeTitle(recipe, 'ta')}. ${fullTa}`);
                    }
                  }}
                  className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-bold text-white transition active:scale-95"
                  style={{ backgroundColor: voice.speaking ? '#DC2626' : 'var(--accent-primary)' }}
                >
                  {voice.speaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  <span>{voice.speaking ? 'Stop AI' : 'Listen AI'}</span>
                </button>
              )}
            </div>
            <ol className="space-y-2.5">
              {recipe.steps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 text-[14px] leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <span
                    className="tabular-nums mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[12px] font-bold"
                    style={{ backgroundColor: 'var(--accent-primary-soft)', color: 'var(--accent-primary)' }}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span className="block">{getStepText(step, lang)}</span>
                    {lang !== 'en' && !step.textTa && !step.textTanglish && (
                      <span
                        className="mt-0.5 block text-[11.5px] leading-snug opacity-75"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {step.text}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Sticky Footer CTAs */}
        <div
          className="flex items-center gap-2 border-t px-4 py-3 pb-safe"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <button
            type="button"
            onClick={() => onToggleSave(recipe.id)}
            aria-label={isSaved ? 'Remove from saved' : 'Save recipe'}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition active:scale-95"
            style={{
              borderColor: 'var(--border-subtle)',
              color: isSaved ? 'var(--accent-primary)' : 'var(--ink-secondary)',
              backgroundColor: isSaved ? 'var(--accent-primary-soft)' : 'var(--bg-surface)',
            }}
          >
            <Bookmark className="h-5 w-5" fill={isSaved ? 'currentColor' : 'none'} />
          </button>

          <button
            type="button"
            onClick={() => openWhatsApp(buildWhatsAppRecipeText(result, servings))}
            aria-label="Share recipe on WhatsApp"
            className="flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3.5 text-[13.5px] font-bold transition active:scale-95"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--status-ready)',
              backgroundColor: 'var(--status-ready-soft)',
            }}
          >
            <Share2 className="h-4 w-4" />
            <span>WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={() => {
              voice.stop();
              onStartCook(result, servings);
            }}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl px-4 text-[14.5px] font-extrabold text-white transition active:scale-[0.98]"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          >
            <ChefHat className="h-5 w-5" />
            <span>{t.startCooking}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
