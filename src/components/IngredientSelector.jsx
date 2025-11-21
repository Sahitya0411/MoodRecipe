export default function IngredientSelector({ ingredients, selectedIngredients, onToggle }) {
  return (
    <div className="bg-white dark:bg-[#0b0b0c] rounded-xl border border-[#e5e5e5] dark:border-[#2a2a2a] p-6">
      <h3 className="text-sm font-semibold mb-3 text-[#666] dark:text-[#8b8b8b]">
        Select ingredients for this mood:
      </h3>
      <div className="flex flex-wrap gap-2">
        {ingredients.map((item) => {
          const name = item.ingredient || item.name || item;
          const reason = item.reason;
          const isSelected = selectedIngredients.includes(name);
          return (
            <div key={name} className="relative group">
              <button
                onClick={() => onToggle(name)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white dark:bg-[#0b0b0c] text-[#333] dark:text-[#c9c9c9] border-[#e5e5e5] dark:border-[#2a2a2a] hover:border-indigo-500/50'
                } border`}
              >
                {name}
              </button>
              {reason && (
                <div className="absolute z-20 w-64 max-w-xs bottom-full mb-2 left-1/2 -translate-x-1/2 rounded-xl border border-[#e5e5e5] bg-white text-xs text-black shadow-xl p-3 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-150">
                  <div className="font-semibold mb-1 text-[11px] uppercase tracking-wide text-[#888] dark:text-[#9a9a9a]">
                    Why this ingredient
                  </div>
                  <div className="leading-snug whitespace-pre-line">
                    {reason}
                  </div>
                  <div className="absolute left-1/2 top-full -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-white" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
