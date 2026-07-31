import { create } from 'zustand';

interface CommandStoreState {
  recentCommandIds: string[];
  pinnedCommandIds: string[];
  searchHistory: string[];
  selectedIndex: number;
  addRecentCommand: (id: string) => void;
  togglePinCommand: (id: string) => void;
  addSearchHistory: (query: string) => void;
  setSelectedIndex: (index: number | ((prev: number) => number)) => void;
  clearHistory: () => void;
}

const STORAGE_KEY_RECENTS = 'pylite_recent_commands';
const STORAGE_KEY_PINNED = 'pylite_pinned_commands';

const loadStoredList = (key: string, defaults: string[]): string[] => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaults;
  } catch {
    return defaults;
  }
};

export const useCommandStore = create<CommandStoreState>((set) => ({
  recentCommandIds: loadStoredList(STORAGE_KEY_RECENTS, [
    'file.create',
    'python.runFile',
    'appearance.switchTheme',
    'settings.open',
  ]),
  pinnedCommandIds: loadStoredList(STORAGE_KEY_PINNED, [
    'python.runFile',
    'file.save',
  ]),
  searchHistory: [],
  selectedIndex: 0,

  addRecentCommand: (id: string) => {
    set((state) => {
      const filtered = state.recentCommandIds.filter((item) => item !== id);
      const updated = [id, ...filtered].slice(0, 10);
      try {
        localStorage.setItem(STORAGE_KEY_RECENTS, JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return { recentCommandIds: updated };
    });
  },

  togglePinCommand: (id: string) => {
    set((state) => {
      const isPinned = state.pinnedCommandIds.includes(id);
      const updated = isPinned
        ? state.pinnedCommandIds.filter((item) => item !== id)
        : [...state.pinnedCommandIds, id];
      try {
        localStorage.setItem(STORAGE_KEY_PINNED, JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return { pinnedCommandIds: updated };
    });
  },

  addSearchHistory: (query: string) => {
    if (!query.trim()) return;
    set((state) => {
      const filtered = state.searchHistory.filter((q) => q !== query);
      return { searchHistory: [query, ...filtered].slice(0, 5) };
    });
  },

  setSelectedIndex: (index) => {
    set((state) => ({
      selectedIndex: typeof index === 'function' ? index(state.selectedIndex) : index,
    }));
  },

  clearHistory: () => {
    set({ recentCommandIds: [], searchHistory: [] });
    localStorage.removeItem(STORAGE_KEY_RECENTS);
  },
}));
