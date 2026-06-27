"use client";

import { useCallback, useMemo, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { experiencesWithMedia, type ExperienceWithMedia } from "@/lib/experience-media";

export const ALL = "all";

export type ExperienceParam = "search" | "category" | "destination";

export type UseExperiencesResult = {
  /** The dataset filtered by the current URL params. */
  experiences: ExperienceWithMedia[];
  total: number;
  /** Current values, read from the URL (the source of truth). */
  search: string;
  category: string;
  destination: string;
  /** Option lists derived from the dataset, for the filter controls. */
  categories: string[];
  destinations: string[];
  hasActiveFilters: boolean;
  isPending: boolean;
  /** Write a single param to the URL; empty/`all` values are removed. */
  setParam: (key: ExperienceParam, value: string) => void;
  clearFilters: () => void;
};

// Case-insensitive title matcher per the brief: `new RegExp(term, "i")`.
// Falls back to a literal substring match if the input isn't valid regex.
function buildTitleMatcher(term: string): (title: string) => boolean {
  const trimmed = term.trim();
  if (!trimmed) return () => true;

  try {
    const regex = new RegExp(trimmed, "i");
    return (title) => regex.test(title);
  } catch {
    const lowered = trimmed.toLowerCase();
    return (title) => title.toLowerCase().includes(lowered);
  }
}

export function useExperiences(): UseExperiencesResult {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? ALL;
  const destination = searchParams.get("destination") ?? ALL;

  const categories = useMemo(
    () => Array.from(new Set(experiencesWithMedia.map((e) => e.category))).sort(),
    [],
  );
  const destinations = useMemo(
    () => Array.from(new Set(experiencesWithMedia.map((e) => e.destination))).sort(),
    [],
  );

  const experiences = useMemo(() => {
    const matchesTitle = buildTitleMatcher(search);
    return experiencesWithMedia.filter((experience) => {
      if (!matchesTitle(experience.title)) return false;
      if (category !== ALL && experience.category !== category) return false;
      if (destination !== ALL && experience.destination !== destination) return false;
      return true;
    });
  }, [search, category, destination]);

  const setParam = useCallback(
    (key: ExperienceParam, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (!value || value === ALL) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      const query = params.toString();
      startTransition(() => {
        router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
      });
    },
    [searchParams, pathname, router],
  );

  const clearFilters = useCallback(() => {
    startTransition(() => {
      router.replace(pathname, { scroll: false });
    });
  }, [pathname, router]);

  const hasActiveFilters = search !== "" || category !== ALL || destination !== ALL;

  return {
    experiences,
    total: experiences.length,
    search,
    category,
    destination,
    categories,
    destinations,
    hasActiveFilters,
    isPending,
    setParam,
    clearFilters,
  };
}
