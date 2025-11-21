import RecipeCard from './RecipeCard';

export default function RecipeGrid({
  recipes,
  status,
  error,
  selectedIngredients = [],
  isLoading = false,
  page = 1,
  canPrev = false,
  canNext = false,
  onPrevPage,
  onNextPage
}) {
  return (
    <section className="rounded-xl p-4 sm:p-6 border border-[#e5e5e5] dark:border-[#2a2a2a] bg-white/70 dark:bg-[#0f0f10]/60 backdrop-blur">
      <h2 className="text-lg font-semibold mb-3">Results {recipes.length > 0 && `(${recipes.length})`}</h2>
      
      {status && (
        <p className="text-xs text-[#666] dark:text-[#8b8b8b] mb-3">{status}</p>
      )}

      {error && (
        <p className="text-xs text-red-600 dark:text-red-500 mb-3">{error}</p>
      )}

      {recipes.length === 0 && !status && !error && !isLoading && (
        <p className="text-xs text-[#666] dark:text-[#8b8b8b]">
          No results. Try selecting different ingredients.
        </p>
      )}

      {!isLoading && recipes.length > 0 && (
        <>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-3">
            {recipes.map((recipe, idx) => (
              <RecipeCard 
                key={recipe.Recipe_id || recipe.id || idx} 
                recipe={recipe} 
                selectedIngredients={selectedIngredients}
              />
            ))}
          </div>

          {(onPrevPage || onNextPage) && (
            <div className="flex items-center justify-between mt-4 text-xs">
              <button
                type="button"
                onClick={canPrev && onPrevPage ? onPrevPage : undefined}
                disabled={!canPrev}
                className="px-3 py-1 rounded border border-[#e5e5e5] dark:border-[#2a2a2a] bg-white/70 dark:bg-[#111] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="text-[#666] dark:text-[#8b8b8b]">Page {page}</span>
              <button
                type="button"
                onClick={canNext && onNextPage ? onNextPage : undefined}
                disabled={!canNext}
                className="px-3 py-1 rounded border border-[#e5e5e5] dark:border-[#2a2a2a] bg-white/70 dark:bg-[#111] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
