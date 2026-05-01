import { create } from 'zustand';

interface UIState {
  isSearchOpen: boolean;
  isProfileMenuOpen: boolean;
  activeProfile: string | null;
  showSplash: boolean;
  setSearchOpen: (open: boolean) => void;
  setProfileMenuOpen: (open: boolean) => void;
  setActiveProfile: (id: string | null) => void;
  setShowSplash: (show: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isSearchOpen: false,
  isProfileMenuOpen: false,
  activeProfile: null,
  showSplash: true,
  setSearchOpen: (open) => set({ isSearchOpen: open }),
  setProfileMenuOpen: (open) => set({ isProfileMenuOpen: open }),
  setActiveProfile: (id) => set({ activeProfile: id }),
  setShowSplash: (show) => set({ showSplash: show }),
}));
