"use client";

import type { MouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useFavorites } from "@/context/FavoritesContext";

type FavoriteButtonProps = {
  experienceId: number;
  title: string;
  className?: string;
  neutralColorClass?: string;
};

export default function FavoriteButton({
  experienceId,
  title,
  className = "",
  neutralColorClass = "text-black",
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(experienceId);
  const prefersReducedMotion = useReducedMotion();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    // The card wraps the image in a full-cover link; keep the heart from
    // triggering navigation when it sits inside an interactive surface.
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(experienceId);
  };

  return (
    <motion.button
      type="button"
      aria-label={
        favorite ? `Remove ${title} from favorites` : `Add ${title} to favorites`
      }
      aria-pressed={favorite}
      onClick={handleClick}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.85 }}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-lg shadow-sm backdrop-blur transition hover:scale-105 ${
        favorite ? "text-rose-500" : neutralColorClass
      } ${className}`}
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={favorite ? "on" : "off"}
          initial={prefersReducedMotion ? false : { scale: 0.4, opacity: 0 }}
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { scale: [0.4, 1.25, 1], opacity: 1 }
          }
          exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.4, opacity: 0 }}
          transition={{ duration: 0.32, ease: "easeOut" }}
          className="leading-none"
        >
          {favorite ? "♥" : "♡"}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
