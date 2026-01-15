import { useState, useEffect } from "react";

export interface FavoritePair {
  from: string;
  to: string;
  id: string;
}

const STORAGE_KEY = "favorite-pairs";

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<FavoritePair[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setFavorites(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse favorites", e);
      }
    }
  }, []);

  const addFavorite = (from: string, to: string) => {
    const newFavorite: FavoritePair = {
      from,
      to,
      id: `${from}-${to}`,
    };

    setFavorites((prev) => {
      // Check if already exists
      if (prev.some((f) => f.id === newFavorite.id)) {
        return prev;
      }
      const newFavorites = [...prev, newFavorite];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newFavorites));
      return newFavorites;
    });
  };

  const removeFavorite = (id: string) => {
    setFavorites((prev) => {
      const newFavorites = prev.filter((f) => f.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newFavorites));
      return newFavorites;
    });
  };

  const isFavorite = (from: string, to: string) => {
    return favorites.some((f) => f.from === from && f.to === to);
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
  };
};
