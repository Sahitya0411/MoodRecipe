export default function SearchFilters({ filters, onFilterChange, onSearch, isLoading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <section className="rounded-xl p-4 sm:p-6 border border-[#e5e5e5] dark:border-[#2a2a2a] bg-white/70 dark:bg-[#0f0f10]/60 backdrop-blur">
      <h2 className="text-lg font-semibold mb-3">Search filters</h2>
      <form onSubmit={handleSubmit} className="grid gap-3">
        <label className="grid gap-1.5">
          <span className="text-xs text-[#666] dark:text-[#8b8b8b]">Include ingredients (comma-separated)</span>
          <input
            type="text"
            value={filters.includeIngredients}
            onChange={(e) => onFilterChange('includeIngredients', e.target.value)}
            placeholder="e.g., salmon, spinach"
            className="w-full px-3 py-2.5 rounded-lg border border-[#e5e5e5] dark:border-[#2a2a2a] bg-white dark:bg-[#0b0b0c] focus:outline-none focus:border-indigo-500/70"
          />
        </label>

        <label className="grid gap-1.5">
          <span className="text-xs text-[#666] dark:text-[#8b8b8b]">Exclude ingredients (comma-separated)</span>
          <input
            type="text"
            value={filters.excludeIngredients}
            onChange={(e) => onFilterChange('excludeIngredients', e.target.value)}
            placeholder="e.g., peanuts"
            className="w-full px-3 py-2.5 rounded-lg border border-[#e5e5e5] dark:border-[#2a2a2a] bg-white dark:bg-[#0b0b0c] focus:outline-none focus:border-indigo-500/70"
          />
        </label>

        <label className="grid gap-1.5">
          <span className="text-xs text-[#666] dark:text-[#8b8b8b]">Title contains</span>
          <input
            type="text"
            value={filters.title}
            onChange={(e) => onFilterChange('title', e.target.value)}
            placeholder="e.g., salad"
            className="w-full px-3 py-2.5 rounded-lg border border-[#e5e5e5] dark:border-[#2a2a2a] bg-white dark:bg-[#0b0b0c] focus:outline-none focus:border-indigo-500/70"
          />
        </label>

        <button
          type="submit"
          disabled={isLoading}
          className="px-4 py-2.5 rounded-lg bg-indigo-600 text-white border border-indigo-600 hover:opacity-90 disabled:opacity-50 transition w-full"
        >
          {isLoading ? 'Loading...' : 'Find recipes'}
        </button>
      </form>
    </section>
  );
}
