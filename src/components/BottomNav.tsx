import { Bookmark, ChefHat, Flame, Refrigerator, SlidersHorizontal } from 'lucide-react';
import type { UIStrings } from '../i18n/ui';
import type { ActiveTab } from '../types/recipe';

interface BottomNavProps {
  activeTab: ActiveTab;
  onChange: (tab: ActiveTab) => void;
  readyCount: number;
  savedCount: number;
  t: UIStrings;
}

export function BottomNav({ activeTab, onChange, readyCount, savedCount, t }: BottomNavProps) {
  const items: { id: ActiveTab; label: string; icon: typeof Refrigerator; badge?: number }[] = [
    { id: 'fridge', label: t.navFridge, icon: Refrigerator },
    { id: 'recipes', label: t.navRecipes, icon: ChefHat, badge: readyCount > 0 ? readyCount : undefined },
    { id: 'masalas', label: t.navMasalas, icon: Flame },
    { id: 'saved', label: t.navSaved, icon: Bookmark, badge: savedCount > 0 ? savedCount : undefined },
    { id: 'pantry', label: t.navPantry, icon: SlidersHorizontal },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t pb-safe"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto grid max-w-lg grid-cols-5 px-1 pt-1.5">
        {items.map(({ id, label, icon: Icon, badge }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              aria-current={active ? 'page' : undefined}
              className="relative flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 py-1 transition-colors"
              style={{
                color: active ? 'var(--accent-primary)' : 'var(--ink-muted)',
                backgroundColor: active ? 'var(--accent-primary-soft)' : 'transparent',
              }}
            >
              <span className="relative inline-flex">
                <Icon className="h-5 w-5" strokeWidth={active ? 2.4 : 2} />
                {badge !== undefined && (
                  <span
                    className="tabular-nums absolute -right-2.5 -top-1.5 inline-flex min-w-[16px] items-center justify-center rounded-full px-1 text-[9.5px] font-bold leading-4 text-white"
                    style={{
                      backgroundColor: id === 'recipes' ? 'var(--status-ready)' : 'var(--accent-primary)',
                    }}
                  >
                    {badge > 99 ? '99+' : badge}
                  </span>
                )}
              </span>
              <span className="truncate text-[10.5px] font-semibold tracking-tight">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
