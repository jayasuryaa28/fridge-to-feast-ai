import { useEffect, useMemo, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { CookMode } from './components/CookMode';
import { FridgePicker } from './components/FridgePicker';
import { PantryView } from './components/PantryView';
import { RecipeList } from './components/RecipeList';
import { RecipeSheet } from './components/RecipeSheet';
import { SavedView } from './components/SavedView';
import { DEFAULT_STAPLE_IDS } from './data/ingredients';
import { RECIPES } from './data/recipes';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { ActiveTab, DietType, MatchResult } from './types/recipe';
import { matchAllRecipes } from './utils/matcher';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('fridge');
  const [selectedList, setSelectedList] = useLocalStorage<string[]>('f2f_fridge_items', []);
  const [pantryList, setPantryList] = useLocalStorage<string[]>('f2f_pantry_items', DEFAULT_STAPLE_IDS);
  const [savedList, setSavedList] = useLocalStorage<string[]>('f2f_saved_recipes', []);
  const [darkMode, setDarkMode] = useLocalStorage<boolean>('f2f_dark_mode', false);
  const [defaultDiet, setDefaultDiet] = useLocalStorage<'all' | DietType>('f2f_default_diet', 'all');

  const [openRecipeId, setOpenRecipeId] = useState<string | null>(null);
  const [cookingSession, setCookingSession] = useState<{ recipeId: string; servings: number } | null>(null);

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

  // Support deep-link URLs like #recipe/lemon-rice shared on WhatsApp
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#recipe/')) {
        const id = hash.slice('#recipe/'.length);
        if (RECIPES.some((r) => r.id === id)) {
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

  const openResult = useMemo(
    () => (openRecipeId ? matchedResults.find((r) => r.recipe.id === openRecipeId) ?? null : null),
    [openRecipeId, matchedResults],
  );

  const cookResult = useMemo(
    () =>
      cookingSession
        ? matchedResults.find((r) => r.recipe.id === cookingSession.recipeId) ?? null
        : null,
    [cookingSession, matchedResults],
  );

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
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-canvas)' }}>
      <main>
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
          />
        )}

        {activeTab === 'recipes' && (
          <RecipeList
            results={matchedResults}
            savedIds={savedIds}
            selectedCount={selectedIds.size}
            defaultDiet={defaultDiet}
            onOpenRecipe={handleOpenRecipe}
            onToggleSave={toggleSaveRecipe}
            onGoToFridge={() => setActiveTab('fridge')}
          />
        )}

        {activeTab === 'saved' && (
          <SavedView
            results={matchedResults}
            savedIds={savedIds}
            hasFridgeSelection={selectedIds.size > 0}
            onOpenRecipe={handleOpenRecipe}
            onToggleSave={toggleSaveRecipe}
            onBrowseRecipes={() => setActiveTab('recipes')}
          />
        )}

        {activeTab === 'pantry' && (
          <PantryView
            pantryIds={pantryIds}
            darkMode={darkMode}
            defaultDiet={defaultDiet}
            onTogglePantry={togglePantryItem}
            onResetPantry={() => setPantryList(DEFAULT_STAPLE_IDS)}
            onToggleDarkMode={() => setDarkMode((d) => !d)}
            onChangeDefaultDiet={setDefaultDiet}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        onChange={setActiveTab}
        readyCount={readyCount}
        savedCount={savedIds.size}
      />

      {openResult && (
        <RecipeSheet
          result={openResult}
          isSaved={savedIds.has(openResult.recipe.id)}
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
          onExit={() => setCookingSession(null)}
          onToggleSave={toggleSaveRecipe}
        />
      )}
    </div>
  );
}
