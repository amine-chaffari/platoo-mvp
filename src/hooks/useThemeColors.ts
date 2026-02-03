import { useTheme } from '../contexts/ThemeContext';
import { Colors } from '../constants/colors';

export function useThemeColors() {
  const { isDark } = useTheme();

  return {
    primary: Colors.primary,
    primaryDark: Colors.primaryDark,
    background: isDark ? Colors.backgroundDark : Colors.background,
    text: isDark ? Colors.textDark : Colors.text,
    textSecondary: isDark ? Colors.textSecondaryDark : Colors.textSecondary,
    border: isDark ? Colors.borderDark : Colors.border,
    card: isDark ? Colors.cardDark : Colors.card,
    error: Colors.error,
    success: Colors.success,
    accent: Colors.accent,
    accentForeground: Colors.accentForeground,
    secondary: Colors.secondary,
    secondaryForeground: Colors.secondaryForeground,
    muted: isDark ? Colors.mutedDark : Colors.muted,
    mutedForeground: isDark ? Colors.mutedForegroundDark : Colors.mutedForeground,
    inputBackground: isDark ? Colors.inputBackgroundDark : Colors.inputBackground,
    switchBackground: Colors.switchBackground,
    // Legacy
    orange: Colors.orange,
    green: Colors.green,
    gray: Colors.gray,
    lightGray: Colors.lightGray,
  };
}
