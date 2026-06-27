"use client";

import { ALL } from "@/hooks/useExperiences";

type FilterBarProps = {
  category: string;
  destination: string;
  categories: string[];
  destinations: string[];
  onCategoryChange: (value: string) => void;
  onDestinationChange: (value: string) => void;
};

export default function FilterBar({
  category,
  destination,
  categories,
  destinations,
  onCategoryChange,
  onDestinationChange,
}: FilterBarProps) {
  return (
    <>
      <label className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-black/50">
          Category
        </span>
        <select
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="w-full rounded-full border border-black/15 bg-white px-5 py-3 text-base outline-none transition focus:border-black/40 lg:w-48"
        >
          <option value={ALL}>All categories</option>
          {categories.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-black/50">
          Destination
        </span>
        <select
          value={destination}
          onChange={(event) => onDestinationChange(event.target.value)}
          className="w-full rounded-full border border-black/15 bg-white px-5 py-3 text-base outline-none transition focus:border-black/40 lg:w-56"
        >
          <option value={ALL}>All destinations</option>
          {destinations.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
    </>
  );
}
