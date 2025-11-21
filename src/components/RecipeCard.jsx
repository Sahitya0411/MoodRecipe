import { Link } from 'react-router-dom';

export default function RecipeCard({ recipe, selectedIngredients = [] }) {
  const title = recipe.Recipe_title || recipe.title || recipe.name || `Recipe #${recipe.Recipe_id || recipe.id || ''}`;
  const recipeId = recipe.Recipe_id || recipe.recipe_id || recipe.id || recipe._id;
  const region = recipe.Region || recipe.Sub_region || recipe.Continent || '';

  // Find matching ingredients from selected ones
  const recipeIngredient = recipe.ingredient || '';
  const matchingIngredients = selectedIngredients.length > 0 
    ? selectedIngredients.filter(ing => 
        recipeIngredient.toLowerCase().includes(ing.toLowerCase())
      )
    : [];

  const details = [];
  if (recipe.total_time) details.push(`⏱ ${recipe.total_time} min`);
  if (recipe['energy (kcal)']) details.push(`🔥 ${Math.round(recipe['energy (kcal)'])} kcal`);
  
  // Show matching ingredients if any are selected, otherwise show the recipe's ingredient field
  if (matchingIngredients.length > 0) {
    details.push(`🥘 ${matchingIngredients.join(', ')}`);
  } else if (recipeIngredient && selectedIngredients.length === 0) {
    details.push(`🥘 ${recipeIngredient}`);
  }

  return (
    <article className="card-hover border border-[#e5e5e5] dark:border-[#2a2a2a] bg-white dark:bg-[#0b0b0c] rounded-xl overflow-hidden grid">
      <div className="p-3 grid gap-2">
        <h3 className="font-semibold text-sm leading-snug">{title}</h3>
        {region && (
          <p className="text-xs text-[#666] dark:text-[#8b8b8b]">{region}</p>
        )}
        {details.length > 0 && (
          <p className="text-xs leading-relaxed text-[#333] dark:text-[#c9c9c9]">{details.join(' • ')}</p>
        )}
        <div className="flex gap-2">
          <Link
            to={`/recipe/${recipeId}`}
            className="px-3 py-1.5 text-sm rounded-lg border border-[#e5e5e5] dark:border-[#2a2a2a] hover:border-indigo-500/70 transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
