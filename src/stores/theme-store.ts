import { create } from 'zustand';

import type { Theme } from '@/models';

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
}

function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // localStorage may be unavailable
  }
}

function readStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem('theme');
    if (stored === 'light') { return 'light'; }
  } catch {
    // localStorage may be unavailable
  }
  return 'dark';
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: readStoredTheme(),

  toggleTheme: (): void => {
    const next: Theme = get().theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    set({ theme: next });
  },
}));
