"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

type FavoritesContextValue = {
  favoriteIds: number[];
  count: number;
  isFavorite: (experienceId: number) => boolean;
  toggleFavorite: (experienceId: number) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Per the brief, favorites are the one piece of UI state that lives in
  // useState (not the URL). Held here at the top of the client tree, backed by a
  // Context, so every route shares one list without a page reload. No persistence.
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  const toggleFavorite = useCallback((experienceId: number) => {
    setFavoriteIds((current) =>
      current.includes(experienceId)
        ? current.filter((id) => id !== experienceId)
        : [...current, experienceId],
    );
  }, []);

  const isFavorite = useCallback(
    (experienceId: number) => favoriteIds.includes(experienceId),
    [favoriteIds],
  );

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favoriteIds,
      count: favoriteIds.length,
      isFavorite,
      toggleFavorite,
    }),
    [favoriteIds, isFavorite, toggleFavorite],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }

  return context;
}
