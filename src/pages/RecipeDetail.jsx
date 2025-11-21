import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchRecipeById, fetchRecipeInstructions } from '../services/api';

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [ingredients, setIngredients] = useState([]);
  const [instructions, setInstructions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadRecipe = async () => {
      setIsLoading(true);
      setError('');
      
      try {
        const [recipeData, instructionsData] = await Promise.all([
          fetchRecipeById(id),
          fetchRecipeInstructions(id).catch(() => ({ steps: [] }))
        ]);
        
        setRecipe(recipeData.recipe);
        setIngredients(recipeData.ingredients || []);
        setInstructions(instructionsData.steps || []);
      } catch (err) {
        setError(`Failed to load recipe details. ${err.message}`);
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      loadRecipe();
    }
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0a0b] text-[#111] dark:text-[#e9e9e9]">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 px-4 py-2 text-sm rounded-lg border border-[#e5e5e5] dark:border-[#2a2a2a] hover:border-indigo-500/70"
          >
            ← Back
          </button>
          <div className="text-center py-12">Loading recipe details...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0a0b] text-[#111] dark:text-[#e9e9e9]">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 px-4 py-2 text-sm rounded-lg border border-[#e5e5e5] dark:border-[#2a2a2a] hover:border-indigo-500/70"
          >
            ← Back
          </button>
          <div className="text-center py-12 text-red-500">{error}</div>
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0a0b] text-[#111] dark:text-[#e9e9e9]">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 px-4 py-2 text-sm rounded-lg border border-[#e5e5e5] dark:border-[#2a2a2a] hover:border-indigo-500/70"
          >
            ← Back
          </button>
          <div className="text-center py-12">Recipe not found</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0a0b] text-[#111] dark:text-[#e9e9e9]">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 px-4 py-2 text-sm rounded-lg border border-[#e5e5e5] dark:border-[#2a2a2a] hover:border-indigo-500/70 transition-colors"
        >
          ← Back to Results
        </button>

        {/* Recipe Header */}
        <div className="bg-white dark:bg-[#0b0b0c] rounded-xl border border-[#e5e5e5] dark:border-[#2a2a2a] overflow-hidden mb-6">
          <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">{recipe.recipe_title}</h1>
            
            {/* Recipe Meta */}
            <div className="flex flex-wrap gap-4 text-sm text-[#666] dark:text-[#8b8b8b] mb-4">
              {recipe.region && (
                <span className="flex items-center gap-1">
                  🌍 {recipe.region}
                  {recipe.sub_region && ` • ${recipe.sub_region}`}
                </span>
              )}
              {recipe.servings && <span>👥 {recipe.servings} servings</span>}
            </div>

            {/* Time Info */}
            <div className="flex flex-wrap gap-4 text-sm mb-4">
              {recipe.prep_time && (
                <div className="px-3 py-2 bg-[#f5f5f5] dark:bg-[#1a1a1b] rounded-lg">
                  <span className="text-[#666] dark:text-[#8b8b8b]">Prep:</span> <strong>{recipe.prep_time} min</strong>
                </div>
              )}
              {recipe.cook_time && (
                <div className="px-3 py-2 bg-[#f5f5f5] dark:bg-[#1a1a1b] rounded-lg">
                  <span className="text-[#666] dark:text-[#8b8b8b]">Cook:</span> <strong>{recipe.cook_time} min</strong>
                </div>
              )}
              {recipe.total_time && (
                <div className="px-3 py-2 bg-[#f5f5f5] dark:bg-[#1a1a1b] rounded-lg">
                  <span className="text-[#666] dark:text-[#8b8b8b]">Total:</span> <strong>{recipe.total_time} min</strong>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Nutrition Info */}
        <div className="bg-white dark:bg-[#0b0b0c] rounded-xl border border-[#e5e5e5] dark:border-[#2a2a2a] p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Nutrition Facts</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {recipe['energy (kcal)'] && (
              <div className="text-center p-3 bg-[#f5f5f5] dark:bg-[#1a1a1b] rounded-lg">
                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{Math.round(recipe['energy (kcal)'])}</div>
                <div className="text-xs text-[#666] dark:text-[#8b8b8b]">energy (kcal)</div>
              </div>
            )}
            {recipe['protein (g)'] && (
              <div className="text-center p-3 bg-[#f5f5f5] dark:bg-[#1a1a1b] rounded-lg">
                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{Math.round(recipe['protein (g)'])}g</div>
                <div className="text-xs text-[#666] dark:text-[#8b8b8b]">Protein</div>
              </div>
            )}
            {recipe['carbohydrate, by difference (g)'] && (
              <div className="text-center p-3 bg-[#f5f5f5] dark:bg-[#1a1a1b] rounded-lg">
                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{Math.round(recipe['carbohydrate, by difference (g)'])}g</div>
                <div className="text-xs text-[#666] dark:text-[#8b8b8b]">Carbs</div>
              </div>
            )}
            {recipe['total lipid (fat) (g)'] && (
              <div className="text-center p-3 bg-[#f5f5f5] dark:bg-[#1a1a1b] rounded-lg">
                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{Math.round(recipe['total lipid (fat) (g)'])}g</div>
                <div className="text-xs text-[#666] dark:text-[#8b8b8b]">Fat</div>
              </div>
            )}
          </div>
        </div>

        {/* Ingredients */}
        {ingredients.length > 0 && (
          <div className="bg-white dark:bg-[#0b0b0c] rounded-xl border border-[#e5e5e5] dark:border-[#2a2a2a] p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">Ingredients</h2>
            <ul className="space-y-3">
              {ingredients.map((ing, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[15px] leading-relaxed">
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold mt-0.5">•</span>
                  <span className="flex-1">
                    {ing.quantity && ing.unit ? (
                      <>
                        <span className="font-semibold">{ing.quantity} {ing.unit}</span>
                        {' '}
                        <span>{ing.ingredient}</span>
                        {ing.state && <span className="text-[#666] dark:text-[#8b8b8b]">, {ing.state}</span>}
                      </>
                    ) : (
                      <span>{ing.ingredient_phrase}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Instructions */}
        {instructions.length > 0 && (
          <div className="bg-white dark:bg-[#0b0b0c] rounded-xl border border-[#e5e5e5] dark:border-[#2a2a2a] p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">Instructions</h2>
            <div className="space-y-4">
              {instructions.flatMap(instruction => 
                instruction.split('.').map(s => s.trim()).filter(Boolean)
              ).map((step, idx) => (
                <div key={idx} className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-600 dark:bg-indigo-400 text-white dark:text-black text-sm flex items-center justify-center font-bold">
                    {idx + 1}
                  </span>
                  <p className="pt-1 leading-relaxed capitalize-first">{step}.</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Utensils */}
        {recipe.utensils && (
          <div className="bg-white dark:bg-[#0b0b0c] rounded-xl border border-[#e5e5e5] dark:border-[#2a2a2a] p-6">
            <h2 className="text-xl font-bold mb-4">Required Utensils</h2>
            <div className="flex flex-wrap gap-2">
              {recipe.utensils.split('||').filter(Boolean).map((utensil, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1 bg-[#f5f5f5] dark:bg-[#1a1a1b] rounded-full text-sm capitalize"
                >
                  {utensil.trim()}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
