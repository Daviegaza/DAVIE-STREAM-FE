import { create } from 'zustand';
import type { WatchProgress } from '../utils/types';

interface WatchState {
  progress: Record<string, WatchProgress>;
  updateProgress: (movieId: string, currentTime: number, duration: number) => void;
  getProgress: (movieId: string) => WatchProgress | null;
  getContinueWatching: () => WatchProgress[];
}

function loadProgress(): Record<string, WatchProgress> {
  try {
    const stored = localStorage.getItem('davie-stream-progress');
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveProgress(progress: Record<string, WatchProgress>) {
  localStorage.setItem('davie-stream-progress', JSON.stringify(progress));
}

export const useWatchStore = create<WatchState>((set, get) => ({
  progress: loadProgress(),
  updateProgress: (movieId, currentTime, duration) =>
    set((state) => {
      const next = {
        ...state.progress,
        [movieId]: { movieId, currentTime, duration, timestamp: Date.now() },
      };
      saveProgress(next);
      return { progress: next };
    }),
  getProgress: (movieId) => get().progress[movieId] ?? null,
  getContinueWatching: () => {
    const all = Object.values(get().progress);
    return all
      .filter((p) => p.currentTime > 30 && p.currentTime < p.duration - 120)
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 10);
  },
}));
