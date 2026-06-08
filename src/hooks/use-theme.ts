import { useThemeStore } from '@/stores';

export function useTheme(): {
  isDark: boolean;
  toggleTheme: () => void;
} {
  const { theme, toggleTheme } = useThemeStore();
  return { isDark: theme === 'dark', toggleTheme };
}
