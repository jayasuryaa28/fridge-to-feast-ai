import type { DietType } from '../types/recipe';

interface DietDotProps {
  diet: DietType;
  showLabel?: boolean;
}

const META: Record<DietType, { label: string; color: string }> = {
  veg: { label: 'Veg', color: 'var(--diet-veg)' },
  egg: { label: 'Egg', color: 'var(--diet-egg)' },
  nonveg: { label: 'Non-Veg', color: 'var(--diet-nonveg)' },
};

export function DietDot({ diet, showLabel = false }: DietDotProps) {
  const { label, color } = META[diet];
  return (
    <span className="inline-flex items-center gap-1" aria-label={label} title={label}>
      <span
        className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border-[1.5px]"
        style={{ borderColor: color }}
      >
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
      </span>
      {showLabel && (
        <span className="text-[11px] font-semibold" style={{ color: 'var(--ink-secondary)' }}>
          {label}
        </span>
      )}
    </span>
  );
}
