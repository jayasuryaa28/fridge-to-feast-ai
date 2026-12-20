import { useEffect, useMemo, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { BrandLogo } from './components/BrandLogo';
import { CookMode } from './components/CookMode';
import { FridgePicker } from './components/FridgePicker';
import { MasalaView } from './components/MasalaView';
import { PantryView } from './components/PantryView';
import { RecipeList } from './components/RecipeList';
import { RecipeSheet } from './components/RecipeSheet';
import { SavedView } from './components/SavedView';
import { DEFAULT_STAPLE_IDS } from './data/ingredients';
import { RECIPES } from './data/recipes';
import { getFusionRecipeById } from './data/recipes_fusion_100k';
import { getMillionRecipeById } from './data/recipes_million';
import { getWorldRecipeById } from './data/recipes_world_100k';
import { useLocalStorage } from './hooks/useLocalStorage';
import { LANGUAGE_OPTIONS, UI_STRINGS, type AppLanguage } from './i18n/ui';
import type { ActiveTab, DietType, MatchResult } from './types/recipe';
import { matchAllRecipes, matchRecipe } from './utils/matcher';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('fridge');
  const [selectedList, setSelectedList] = useLocalStorage<string[]>('f2f_fridge_items', []);
  const [pantryList, setPantryList] = useLocalStorage<string[]>('f2f_pantry_items', DEFAULT_STAPLE_IDS);
  const [savedList, setSavedList] = useLocalStorage<string[]>('f2f_saved_recipes', []);
  const [darkMode, setDarkMode] = useLocalStorage<boolean>('f2f_dark_mode', false);
  const [defaultDiet, setDefaultDiet] = useLocalStorage<'all' | DietType>('f2f_default_diet', 'all');
  const [lang, setLang] = useLocalStorage<AppLanguage>('f2f_language', 'en');

  const [openRecipeId, setOpenRecipeId] = useState<string | null>(null);
  const [cookingSession, setCookingSession] = useState<{ recipeId: string; servings: number } | null>(null);

  const t = UI_STRINGS[lang];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', darkMode ? '#15120F' : '#FAF6F0');
  }, [darkMode]);

  const selectedIds = useMemo(() => new Set(selectedList), [selectedList]);
  const pantryIds = useMemo(() => new Set(pantryList), [pantryList]);
  const savedIds = useMemo(() => new Set(savedList), [savedList]);

  const matchedResults = useMemo(
    () => matchAllRecipes(RECIPES, selectedIds, pantryIds),
    [selectedIds, pantryIds],
  );

  // Support deep-link URLs like #recipe/lemon-rice or #recipe/w100k-0-0-0 shared on WhatsApp
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#recipe/')) {
        const id = hash.slice('#recipe/'.length);
        if (
          RECIPES.some((r) => r.id === id) ||
          getWorldRecipeById(id) !== null ||
          getFusionRecipeById(id) !== null ||
          getMillionRecipeById(id) !== null
        ) {
          setOpenRecipeId(id);
        }
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const readyCount = useMemo(
    () => (selectedIds.size > 0 ? matchedResults.filter((r) => r.tier === 'ready').length : 0),
    [matchedResults, selectedIds.size],
  );

  const oneAwayCount = useMemo(
    () => (selectedIds.size > 0 ? matchedResults.filter((r) => r.tier === 'one_away').length : 0),
    [matchedResults, selectedIds.size],
  );

  const openResult = useMemo(() => {
    if (!openRecipeId) return null;
    const core = matchedResults.find((r) => r.recipe.id === openRecipeId);
    if (core) return core;
    const extra =
      getWorldRecipeById(openRecipeId) ??
      getFusionRecipeById(openRecipeId) ??
      getMillionRecipeById(openRecipeId);
    return extra ? matchRecipe(extra, selectedIds, pantryIds) : null;
  }, [openRecipeId, matchedResults, selectedIds, pantryIds]);

  const cookResult = useMemo(() => {
    if (!cookingSession) return null;
    const core = matchedResults.find((r) => r.recipe.id === cookingSession.recipeId);
    if (core) return core;
    const extra =
      getWorldRecipeById(cookingSession.recipeId) ??
      getFusionRecipeById(cookingSession.recipeId) ??
      getMillionRecipeById(cookingSession.recipeId);
    return extra ? matchRecipe(extra, selectedIds, pantryIds) : null;
  }, [cookingSession, matchedResults, selectedIds, pantryIds]);

  const savedWorldResults = useMemo(() => {
    const out: MatchResult[] = [];
    for (const id of savedList) {
      if (id.startsWith('w100k-') || id.startsWith('f100k-') || id.startsWith('m1m-')) {
        const r = getWorldRecipeById(id) ?? getFusionRecipeById(id) ?? getMillionRecipeById(id);
        if (r) out.push(matchRecipe(r, selectedIds, pantryIds));
      }
    }
    return out;
  }, [savedList, selectedIds, pantryIds]);

  const toggleFridgeItem = (id: string) => {
    setSelectedList((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const applyPreset = (ids: string[]) => {
    setSelectedList((prev) => Array.from(new Set([...prev, ...ids])));
    setActiveTab('recipes');
  };

  const togglePantryItem = (id: string) => {
    setPantryList((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleSaveRecipe = (id: string) => {
    setSavedList((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleOpenRecipe = (result: MatchResult) => {
    setOpenRecipeId(result.recipe.id);
    window.history.replaceState(null, '', `#recipe/${result.recipe.id}`);
  };

  const handleCloseSheet = () => {
    setOpenRecipeId(null);
    if (window.location.hash.startsWith('#recipe/')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const handleStartCook = (result: MatchResult, servings: number) => {
    setOpenRecipeId(null);
    setCookingSession({ recipeId: result.recipe.id, servings });
  };

  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: 'var(--bg-canvas)' }}>
      {/* Compact Sticky Language Switcher Header */}
      <div
        className="sticky top-0 z-20 border-b px-4 py-2 backdrop-blur-md"
        style={{
          backgroundColor: darkMode ? 'rgba(21,18,15,0.88)' : 'rgba(250,246,240,0.9)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="mx-auto flex max-w-lg items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BrandLogo size={28} />
            <span className="text-[14px] font-extrabold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
              Fridge to Feast
            </span>
          </div>
          <div
            className="inline-flex rounded-full p-0.5"
            style={{ backgroundColor: 'var(--bg-muted)' }}
            role="group"
            aria-label="Language switcher"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = lang === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLang(opt.id)}
                  aria-pressed={active}
                  className="rounded-full px-2.5 py-1 text-[11px] font-bold transition"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                    color: active ? '#FFFFFF' : 'var(--ink-secondary)',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <main className="flex-1">
        {activeTab === 'fridge' && (
          <FridgePicker
            selectedIds={selectedIds}
            pantryIds={pantryIds}
            onToggle={toggleFridgeItem}
            onApplyPreset={applyPreset}
            onClearAll={() => setSelectedList([])}
            onViewRecipes={() => setActiveTab('recipes')}
            readyCount={readyCount}
            oneAwayCount={oneAwayCount}
            t={t}
          />
        )}

        {activeTab === 'recipes' && (
          <RecipeList
            results={matchedResults}
            savedIds={savedIds}
            selectedIds={selectedIds}
            pantryIds={pantryIds}
            selectedCount={selectedIds.size}
            defaultDiet={defaultDiet}
            onOpenRecipe={handleOpenRecipe}
            onToggleSave={toggleSaveRecipe}
            onGoToFridge={() => setActiveTab('fridge')}
            lang={lang}
            t={t}
          />
        )}

        {activeTab === 'masalas' && <MasalaView lang={lang} />}

        {activeTab === 'saved' && (
          <SavedView
            results={[...matchedResults, ...savedWorldResults]}
            savedIds={savedIds}
            hasFridgeSelection={selectedIds.size > 0}
            onOpenRecipe={handleOpenRecipe}
            onToggleSave={toggleSaveRecipe}
            onBrowseRecipes={() => setActiveTab('recipes')}
            lang={lang}
            t={t}
          />
        )}

        {activeTab === 'pantry' && (
          <PantryView
            pantryIds={pantryIds}
            darkMode={darkMode}
            defaultDiet={defaultDiet}
            lang={lang}
            t={t}
            onTogglePantry={togglePantryItem}
            onResetPantry={() => setPantryList(DEFAULT_STAPLE_IDS)}
            onToggleDarkMode={() => setDarkMode((d) => !d)}
            onChangeDefaultDiet={setDefaultDiet}
            onChangeLang={setLang}
          />
        )}
      </main>

      {/* Subtle footer shown at the bottom of every page */}
      <footer
        className={`mx-auto w-full max-w-lg px-4 text-center text-[12px] font-semibold ${
          activeTab === 'fridge' && selectedIds.size > 0 ? 'pb-40' : 'pb-24'
        } pt-2`}
        style={{ color: 'var(--ink-muted)' }}
      >
        by <span style={{ color: 'var(--ink-primary)' }}>jayasurya</span>
      </footer>

      <BottomNav
        activeTab={activeTab}
        onChange={setActiveTab}
        readyCount={readyCount}
        savedCount={savedIds.size}
        t={t}
      />

      {openResult && (
        <RecipeSheet
          result={openResult}
          isSaved={savedIds.has(openResult.recipe.id)}
          lang={lang}
          t={t}
          onClose={handleCloseSheet}
          onToggleSave={toggleSaveRecipe}
          onStartCook={handleStartCook}
          onAddIngredientToFridge={toggleFridgeItem}
        />
      )}

      {cookResult && cookingSession && (
        <CookMode
          result={cookResult}
          servings={cookingSession.servings}
          isSaved={savedIds.has(cookResult.recipe.id)}
          lang={lang}
          t={t}
          onExit={() => setCookingSession(null)}
          onToggleSave={toggleSaveRecipe}
        />
      )}
    </div>
  );
}
