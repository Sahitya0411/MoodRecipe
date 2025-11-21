import { useState, useCallback, useMemo, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import MoodSelector from './components/MoodSelector';
import IngredientSelector from './components/IngredientSelector';
import SearchFilters from './components/SearchFilters';
import RecipeGrid from './components/RecipeGrid';
import Hero from './components/Hero';
import RecipeDetail from './pages/RecipeDetail';
import About from './pages/About';
import { fetchRecipes, extractRecipes } from './services/api';
import { supabase } from './lib/supabaseClient';

function App() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [filters, setFilters] = useState({
    includeIngredients: '',
    excludeIngredients: '',
    title: ''
  });
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState('Pick a mood and select ingredients to search.');
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [moodIngredients, setMoodIngredients] = useState([]);
  const [moodIngredientsLoading, setMoodIngredientsLoading] = useState(false);
  const [moodIngredientsError, setMoodIngredientsError] = useState('');
  const [showSplash, setShowSplash] = useState(true);
  const limit = 10;

  const handleMoodSelect = useCallback((moodId) => {
    setSelectedMood(moodId);
    setSelectedIngredients([]); 
    setRecipes([]); 
    setPage(1);
    setMoodIngredients([]);
  }, []);

  const handleIngredientToggle = useCallback((ingredient) => {
    setSelectedIngredients(prev => {
      if (prev.includes(ingredient)) {
        return prev.filter(i => i !== ingredient);
      } else {
        return [...prev, ingredient];
      }
    });
  }, []);

  const handleFilterChange = useCallback((key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleSearch = useCallback(async (targetPage) => {
    const pageToUse = targetPage ?? page;
    setIsLoading(true);
    setStatus('Loading...');
    setError('');
    
    try {
      const data = await fetchRecipes({ ...filters, page: pageToUse, limit });

      let items;
      if (data.recipes && Array.isArray(data.recipes)) {
        items = data.recipes;
      } else {
        items = extractRecipes(data);
      }
      
      if (!items || items.length === 0) {
        setRecipes([]);
        setError('');
        setStatus('No recipes possible for these ingredients.');
      } else {
        setRecipes(items);
        setStatus('');
        setError('');
      }
    } catch (err) {
      const message = err?.message || '';
      if (message.includes('No matching recipes found') || message.includes('404')) {
        setRecipes([]);
        setError('');
        setStatus('No recipes possible for these ingredients.');
      } else {
        setError(`Failed to load recipes. ${message}`);
        setRecipes([]);
      }
    } finally {
      setIsLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    if (selectedIngredients.length > 0) {
      const ingredientsString = selectedIngredients.join(',');
      setFilters(prev => ({ ...prev, includeIngredients: ingredientsString }));
      setPage(1);
    } else if (selectedMood) {
      setRecipes([]);
      setStatus('Select ingredients to search for recipes.');
    }
  }, [selectedIngredients, selectedMood]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const loadMoodIngredients = async () => {
      if (!selectedMood) {
        setMoodIngredients([]);
        setMoodIngredientsError('');
        return;
      }

      setMoodIngredientsLoading(true);
      setMoodIngredientsError('');

      const { data, error } = await supabase
        .from('mood_ingredients')
        .select('ingredient, reason')
        .eq('mood_id', selectedMood)
        .order('ingredient');

      if (error) {
        setMoodIngredients([]);
        setMoodIngredientsError('Failed to load ingredients for this mood.');
      } else {
        setMoodIngredients(data || []);
      }

      setMoodIngredientsLoading(false);
    };

    loadMoodIngredients();
  }, [selectedMood]);

  const handleNextPage = useCallback(() => {
    if (recipes.length === limit) {
      const nextPage = page + 1;
      setPage(nextPage);
      handleSearch(nextPage);
    }
  }, [recipes.length, limit, page, handleSearch]);

  const handlePrevPage = useCallback(() => {
    if (page > 1) {
      const prevPage = page - 1;
      setPage(prevPage);
      handleSearch(prevPage);
    }
  }, [page, handleSearch]);

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#111] dark:bg-[#0a0a0b] dark:text-[#e9e9e9]">
      {showSplash ? (
        <div className="w-full h-screen flex items-center justify-center bg-black">
          <video
            src="/animation.mp4"
            autoPlay
            muted
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <>
          <Header />
          <Routes>
            <Route
              path="/"
              element={
                <main className="max-w-6xl mx-auto px-4 pb-12 space-y-6">
                  <Hero />
                  <MoodSelector selectedMood={selectedMood} onMoodSelect={handleMoodSelect} />
                  {moodIngredientsError && (
                    <p className="text-xs text-red-500">{moodIngredientsError}</p>
                  )}
                  {selectedMood && moodIngredients.length > 0 && (
                    <IngredientSelector
                      ingredients={moodIngredients}
                      selectedIngredients={selectedIngredients}
                      onToggle={handleIngredientToggle}
                    />
                  )}
                  <SearchFilters
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    onSearch={handleSearch}
                    isLoading={isLoading}
                  />
                  <RecipeGrid
                    recipes={recipes}
                    status={status}
                    error={error}
                    selectedIngredients={selectedIngredients}
                    isLoading={isLoading}
                    page={page}
                    canPrev={page > 1}
                    canNext={recipes.length === limit}
                    onPrevPage={handlePrevPage}
                    onNextPage={handleNextPage}
                  />
                </main>
              }
            />
            <Route path="/recipe/:id" element={<RecipeDetail />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </>
      )}
    </div>
  );
}

export default App;
