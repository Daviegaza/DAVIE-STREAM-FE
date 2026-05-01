import { create } from 'zustand';
import type { Movie } from '../utils/types';

interface FavoritesState {
  favorites: Movie[];
  addFavorite: (movie: Movie) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (movie: Movie) => void;
}

function loadFavorites(): Movie[] {
  try {
    const stored = localStorage.getItem('davie-stream-favorites');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveFavorites(favorites: Movie[]) {
  localStorage.setItem('davie-stream-favorites', JSON.stringify(favorites));
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: loadFavorites(),
  addFavorite: (movie) =>
    set((state) => {
      const next = [...state.favorites, movie];
      saveFavorites(next);
      return { favorites: next };
    }),
  removeFavorite: (id) =>
    set((state) => {
      const next = state.favorites.filter((m) => m.id !== id);
      saveFavorites(next);
      return { favorites: next };
    }),
  isFavorite: (id) => get().favorites.some((m) => m.id === id),
  toggleFavorite: (movie) => {
    const { isFavorite, addFavorite, removeFavorite } = get();
    if (isFavorite(movie.id)) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie);
    }
  },
}));
