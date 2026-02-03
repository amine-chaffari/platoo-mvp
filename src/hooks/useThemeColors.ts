import { useTheme } from '../contexts/ThemeContext';
import { Colors } from '../constants/colors';

export type ThemeColors = {
  primary: string;
  primaryDark: string;
  background: string;
  text: string;
  textSecondary: string;
  border: string;
  card: string;
  error: string;
  success: string;
  accent: string;
  accentForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  inputBackground: string;
  switchBackground: string;
  // Legacy
  orange: string;
  green: string;
  gray: string;
  lightGray: string;
};

export function useThemeColors(): ThemeColors {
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
    switchBackground: isDark ? Colors.switchBackgroundDark : Colors.switchBackground,
    // Legacy
    orange: Colors.orange,
    green: Colors.green,
    gray: Colors.gray,
    lightGray: Colors.lightGray,
  };
}
