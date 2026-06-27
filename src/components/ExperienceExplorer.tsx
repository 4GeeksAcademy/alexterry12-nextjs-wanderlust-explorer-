"use client";

import AnimatedCardGrid from "@/components/AnimatedCardGrid";
import FilterBar from "@/components/FilterBar";
import SearchBar from "@/components/SearchBar";
import { useExperiences } from "@/hooks/useExperiences";

export default function ExperienceExplorer() {
  const {
    experiences,
    total,
    search,
    category,
    destination,
    categories,
    destinations,
    hasActiveFilters,
    isPending,
    setParam,
    clearFilters,
  } = useExperiences();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-[28px] border border-black/10 bg-white/70 p-5 backdrop-blur lg:flex-row lg:items-end">
        <SearchBar value={search} onChange={(value) => setParam("search", value)} />
        <FilterBar
          category={category}
          destination={destination}
          categories={categories}
          destinations={destinations}
          onCategoryChange={(value) => setParam("category", value)}
          onDestinationChange={(value) => setParam("destination", value)}
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-black/60" aria-live="polite">
          {total} {total === 1 ? "experience" : "experiences"}
          {hasActiveFilters ? " match your filters" : " to explore"}
        </p>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={clearFilters}
            className="rounded-full border border-black/15 px-4 py-2 text-sm font-semibold transition hover:bg-black hover:text-white"
          >
            Clear filters
          </button>
        ) : null}
      </div>

      {total > 0 ? (
        <AnimatedCardGrid
          experiences={experiences}
          className={`transition-opacity ${isPending ? "opacity-60" : "opacity-100"}`}
        />
      ) : (
        <div className="rounded-[28px] border border-dashed border-black/15 bg-white/50 px-6 py-16 text-center">
          <p className="text-lg font-semibold">No results found</p>
          <p className="mt-2 text-black/60">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
