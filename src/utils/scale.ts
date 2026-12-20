import type { RoundMode } from '../types/recipe';

function roundToStep(value: number, mode: RoundMode): number {
  if (mode === 'whole') return Math.max(1, Math.round(value));
  if (mode === 'half') return Math.round(value * 2) / 2;
  return Math.round(value * 4) / 4;
}

export function formatFraction(value: number): string {
  const whole = Math.floor(value);
  const remainder = Number((value - whole).toFixed(2));

  let frac = '';
  if (remainder >= 0.19 && remainder <= 0.31) frac = '¼';
  else if (remainder >= 0.44 && remainder <= 0.56) frac = '½';
  else if (remainder >= 0.69 && remainder <= 0.81) frac = '¾';
  else if (remainder > 0.05) return value.toFixed(1).replace(/\.0$/, '');

  if (whole === 0 && frac) return frac;
  if (whole > 0 && frac) return `${whole}${frac}`;
  return String(whole);
}

export function formatScaledAmount(
  amount: number | null,
  unit: string,
  baseServings: number,
  targetServings: number,
  scalable = true,
  roundMode: RoundMode = 'quarter',
  dampenAbove4 = false,
): string {
  if (amount === null) return unit;

  const ratio = scalable ? targetServings / baseServings : 1;
  const effectiveRatio =
    dampenAbove4 && targetServings > 4 ? ratio * 0.85 : ratio;

  const raw = amount * effectiveRatio;
  const rounded = roundToStep(raw, roundMode);
  const numStr = formatFraction(rounded);

  if (!unit) return numStr;

  // Smart pluralization for simple units
  const needsPlural =
    rounded > 1 && ['clove', 'slice', 'piece', 'cup', 'sprig', 'pod'].includes(unit);
  return `${numStr} ${needsPlural ? `${unit}s` : unit}`;
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
