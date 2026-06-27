"use client";

import Link from "next/link";
import AnimatedCardGrid from "@/components/AnimatedCardGrid";
import { useFavorites } from "@/context/FavoritesContext";
import type { ExperienceWithMedia } from "@/lib/experience-media";

type FavoritesGalleryProps = {
  experiences: ExperienceWithMedia[];
};

export default function FavoritesGallery({ experiences }: FavoritesGalleryProps) {
  const { isFavorite, count } = useFavorites();
  const favorites = experiences.filter((experience) => isFavorite(experience.id));

  if (count === 0) {
    return (
      <div className="rounded-[28px] border border-dashed border-black/15 bg-white/50 px-6 py-16 text-center">
        <p className="text-lg font-semibold">You haven&apos;t saved any experiences yet</p>
        <p className="mx-auto mt-2 max-w-md text-black/60">
          Tap the heart on any card to keep it here for later.
        </p>
        <Link
          href="/experiences"
          className="mt-6 inline-flex min-h-12 items-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-black/85"
        >
          Browse experiences
        </Link>
      </div>
    );
  }

  return <AnimatedCardGrid experiences={favorites} />;
}
