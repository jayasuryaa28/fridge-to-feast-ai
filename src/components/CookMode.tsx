import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Timer,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { getRecipeTitle, getStepText, getStepTip, getTimerLabel } from '../i18n/recipeText';
import type { AppLanguage, UIStrings } from '../i18n/ui';
import { useTimer } from '../hooks/useTimer';
import { useWakeLock } from '../hooks/useWakeLock';
import type { MatchResult } from '../types/recipe';
import { formatDuration } from '../utils/scale';
import { buildWhatsAppRecipeText, openWhatsApp } from '../utils/share';

interface CookModeProps {
  result: MatchResult;
  servings: number;
  isSaved: boolean;
  lang: AppLanguage;
  t: UIStrings;
  onExit: () => void;
  onToggleSave: (id: string) => void;
}

export function CookMode({ result, servings, isSaved, lang, t, onExit, onToggleSave }: CookModeProps) {
  const { recipe } = result;
  const title = getRecipeTitle(recipe, lang);
  const [stepIdx, setStepIdx] = useState(0);
  const [done, setDone] = useState(false);
  const { timer, startTimer, togglePause, resetTimer, dismissTimer } = useTimer();

  useWakeLock(true);

  const totalSteps = recipe.steps.length;
  const step = recipe.steps[stepIdx];
  const progress = done ? 100 : ((stepIdx + 1) / totalSteps) * 100;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--ink-primary)' }}
      role="dialog"
      aria-modal="true"
      aria-label={`Cooking mode: ${title}`}
    >
      {/* Top Bar */}
      <header className="px-4 pt-4 pb-2">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-2">
          <button
            type="button"
            onClick={onExit}
            aria-label="Exit cooking mode"
            className="flex h-10 w-10 items-center justify-center rounded-full border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <X className="h-5 w-5" />
          </button>

          <div className="min-w-0 flex-1 text-center">
            <p className="truncate text-[14px] font-bold" style={{ color: 'var(--ink-primary)' }}>
              {recipe.emoji} {title}
            </p>
            <p className="tabular-nums text-[11.5px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
              {done ? 'Complete!' : `${t.stepOf} ${stepIdx + 1} / ${totalSteps}`} · {t.screenAwake}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(recipe.id)}
            aria-label={isSaved ? 'Saved' : 'Save recipe'}
            className="flex h-10 w-10 items-center justify-center rounded-full border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: isSaved ? 'var(--accent-primary)' : 'var(--ink-secondary)',
            }}
          >
            <Bookmark className="h-4.5 w-4.5" fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Progress Track */}
        <div
          className="mx-auto mt-3 h-1.5 max-w-lg overflow-hidden rounded-full"
          style={{ backgroundColor: 'var(--border-subtle)' }}
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progress}%`,
              backgroundColor: done ? 'var(--status-ready)' : 'var(--accent-primary)',
            }}
          />
        </div>
      </header>

      {/* Main Centered Step Card */}
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-5 py-6">
        {done ? (
          <div
            className="animate-pop-in rounded-3xl border p-8 text-center"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <CheckCircle2
              className="mx-auto h-14 w-14"
              style={{ color: 'var(--status-ready)' }}
              strokeWidth={1.8}
            />
            <h2 className="mt-4 text-[26px] font-extrabold tracking-[-0.02em]">
              {t.dinnerServed} {recipe.emoji}
            </h2>
            <p className="mt-2 text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
              <strong>{title}</strong> ({servings} serv)
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => openWhatsApp(buildWhatsAppRecipeText(result, servings))}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 text-[14.5px] font-bold text-white"
                style={{ backgroundColor: 'var(--status-ready)' }}
              >
                <Share2 className="h-4.5 w-4.5" />
                Share on WhatsApp
              </button>
              <button
                type="button"
                onClick={onExit}
                className="min-h-[48px] rounded-xl border text-[14.5px] font-bold"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--ink-primary)',
                }}
              >
                {t.backToRecipes}
              </button>
            </div>
          </div>
        ) : (
          <div
            key={stepIdx}
            className="animate-pop-in rounded-3xl border p-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <span
              className="tabular-nums inline-flex rounded-full px-3 py-1 text-[12px] font-extrabold uppercase tracking-wider"
              style={{
                backgroundColor: 'var(--accent-primary-soft)',
                color: 'var(--accent-primary)',
              }}
            >
              {t.stepOf} {stepIdx + 1} / {totalSteps}
            </span>

            <p
              className="mt-4 text-[20px] font-semibold leading-[1.48]"
              style={{ color: 'var(--ink-primary)' }}
            >
              {getStepText(step, lang)}
            </p>
            {lang !== 'en' && !step.textTa && !step.textTanglish && (
              <p
                className="mt-2 rounded-xl px-3 py-2 text-[13px] leading-snug"
                style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-muted)' }}
              >
                {step.text}
              </p>
            )}

            {step.tip && (
              <p
                className="mt-4 rounded-xl p-3 text-[13.5px] font-medium"
                style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--ink-secondary)' }}
              >
                💡 <strong>Tip:</strong> {getStepTip(step, lang)}
              </p>
            )}

            {step.timerSeconds && (
              <button
                type="button"
                onClick={() =>
                  startTimer(
                    `${recipe.id}-${stepIdx}`,
                    getTimerLabel(step, lang),
                    step.timerSeconds!,
                  )
                }
                className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-2xl border px-4 py-2.5 text-[14.5px] font-bold transition active:scale-95"
                style={{
                  backgroundColor: 'var(--status-ready-soft)',
                  borderColor: 'var(--status-ready)',
                  color: 'var(--status-ready)',
                }}
              >
                <Timer className="h-5 w-5" />
                <span>
                  {getTimerLabel(step, lang)} ({formatDuration(step.timerSeconds)})
                </span>
              </button>
            )}
          </div>
        )}
      </main>

      {/* Persistent Floating Timer Bar */}
      {timer && (
        <div className="mx-auto w-full max-w-lg px-4 pb-2">
          <div
            className="flex items-center justify-between gap-2 rounded-2xl px-4 py-2.5 text-white"
            style={{
              backgroundColor: timer.finished ? 'var(--status-ready)' : '#1F1B18',
              boxShadow: 'var(--shadow-float)',
            }}
            aria-live="polite"
          >
            <div className="min-w-0">
              <p className="truncate text-[11.5px] font-semibold text-white/80">
                {timer.finished ? t.timerDone : timer.label}
              </p>
              <p className="tabular-nums text-[20px] font-extrabold leading-tight">
                {timer.finished ? '00:00 🔔' : formatDuration(timer.remainingSeconds)}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              {!timer.finished && (
                <button
                  type="button"
                  onClick={togglePause}
                  aria-label={timer.running ? 'Pause timer' : 'Resume timer'}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15"
                >
                  {timer.running ? <Pause className="h-4.5 w-4.5" /> : <Play className="h-4.5 w-4.5" />}
                </button>
              )}
              <button
                type="button"
                onClick={resetTimer}
                aria-label="Reset timer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={dismissTimer}
                aria-label="Dismiss timer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Thumb-Zone Navigation */}
      {!done && (
        <footer
          className="border-t px-4 py-3 pb-safe"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <div className="mx-auto flex max-w-lg items-center gap-3">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              className="flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-2xl border text-[15px] font-bold transition disabled:opacity-40"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <ArrowLeft className="h-5 w-5" />
              {t.prev}
            </button>
            <button
              type="button"
              onClick={() => {
                if (stepIdx + 1 >= totalSteps) setDone(true);
                else setStepIdx((i) => i + 1);
              }}
              className="flex min-h-[54px] flex-[1.6] items-center justify-center gap-2 rounded-2xl text-[15.5px] font-extrabold text-white transition active:scale-[0.98]"
              style={{
                backgroundColor:
                  stepIdx + 1 >= totalSteps ? 'var(--status-ready)' : 'var(--accent-primary)',
              }}
            >
              <span>{stepIdx + 1 >= totalSteps ? t.finishDish : t.nextStep}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}
