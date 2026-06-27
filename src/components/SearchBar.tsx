"use client";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="flex-1 space-y-2">
      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-black/50">
        Search by title
      </span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Try “sailing”, “climb”, “market”…"
        className="w-full rounded-full border border-black/15 bg-white px-5 py-3 text-base outline-none transition focus:border-black/40"
      />
    </label>
  );
}
