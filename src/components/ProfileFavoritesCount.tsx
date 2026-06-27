"use client";

import Link from "next/link";
import { useFavorites } from "@/context/FavoritesContext";

export default function ProfileFavoritesCount() {
  const { count } = useFavorites();

  return (
    <Link
      href="/favorites"
      className="flex items-center justify-between gap-4 rounded-[24px] border border-black/10 bg-white p-6 transition hover:border-black/25"
    >
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.22em] text-black/45">
          Saved favorites
        </p>
        <p className="mt-2 text-black/60">Experiences you&apos;re keeping an eye on</p>
      </div>
      <span className="text-4xl font-semibold tabular-nums">{count}</span>
    </Link>
  );
}
