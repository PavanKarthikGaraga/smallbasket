import { create } from 'zustand';

interface AppState {
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  selectedCategory: string | null;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string | null) => void;
  clearError: () => void;
}

const useAppStore = create<AppState>((set) => ({
  isLoading: false,
  error: null,
  searchQuery: '',
  selectedCategory: null,

  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },

  setError: (error: string | null) => {
    set({ error, isLoading: false });
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  setSelectedCategory: (category: string | null) => {
    set({ selectedCategory: category });
  },

  clearError: () => {
    set({ error: null });
  },
}));

export default useAppStore;
