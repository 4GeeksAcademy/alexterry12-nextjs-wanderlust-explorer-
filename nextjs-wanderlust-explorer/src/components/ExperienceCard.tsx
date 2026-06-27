"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AutoVideo from "@/components/AutoVideo";
import type { ExperienceWithMedia } from "@/lib/experience-media";

type ExperienceCardProps = {
  experience: ExperienceWithMedia;
  isFavorite?: boolean;
  onToggleFavorite?: (experienceId: number) => void;
};

export default function ExperienceCard({
  experience,
  isFavorite = false,
  onToggleFavorite,
}: ExperienceCardProps) {
  const [canHover, setCanHover] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    const updateHoverState = () => {
      setCanHover(mediaQuery.matches);
    };

    updateHoverState();

    mediaQuery.addEventListener("change", updateHoverState);

    return () => {
      mediaQuery.removeEventListener("change", updateHoverState);
    };
  }, []);

  return (
    <article
      className="group overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
      onMouseEnter={() => setShowPreview(true)}
      onMouseLeave={() => setShowPreview(false)}
      onFocus={() => setShowPreview(true)}
      onBlur={() => setShowPreview(false)}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link href={`/experiences/${experience.id}`} className="absolute inset-0 z-10" aria-label={experience.title} />
        <Image
          src={experience.imageUrl}
          alt={experience.title}
          fill
          sizes="(min-width: 1280px) 28vw, (min-width: 768px) 44vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105 group-focus-within:scale-105"
        />
        {experience.videoUrl && canHover && showPreview ? (
          <div className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
            <AutoVideo
              src={experience.videoUrl}
              poster={experience.imageUrl}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 group-focus-within:scale-105"
            />
          </div>
        ) : null}
        <button
          type="button"
          aria-label={isFavorite ? `Remove ${experience.title} from favorites` : `Add ${experience.title} to favorites`}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite?.(experience.id)}
          className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-lg text-black shadow-sm backdrop-blur transition hover:scale-105"
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-black/45">
              {experience.category}
            </p>
            <h2 className="mt-2 text-xl font-semibold text-black">{experience.title}</h2>
          </div>
          <p className="rounded-full bg-black px-3 py-1 text-sm font-semibold text-white">
            ${experience.price}
          </p>
        </div>
        <p className="text-sm leading-6 text-black/70">{experience.description}</p>
        <div className="flex items-center justify-between text-sm text-black/60">
          <span>{experience.destination}</span>
          <span>{experience.rating.toFixed(1)} / 5.0</span>
        </div>
      </div>
    </article>
  );
}
