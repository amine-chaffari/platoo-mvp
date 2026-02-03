import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native';
import { spacing, borderRadius, typography, shadows } from '../theme';
import { ThemeColors } from '../hooks/useThemeColors';

/**
 * Creates a style sheet with theme-aware styles
 */
export const createThemedStyles = <T extends Record<string, ViewStyle | TextStyle | ImageStyle>>(
  stylesFn: (colors: ThemeColors) => T
) => {
  // This will be called with colors at runtime
  return stylesFn;
};

/**
 * Common style utilities
 */
export const commonStyles = {
  flex1: { flex: 1 },
  flexRow: { flexDirection: 'row' as const },
  flexColumn: { flexDirection: 'column' as const },
  centerContent: {
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  spaceBetween: {
    justifyContent: 'space-between' as const,
  },
  fullWidth: { width: '100%' as const },
  fullHeight: { height: '100%' as const },
};

/**
 * Helper to create consistent container styles
 */
export const createContainerStyle = (colors: ThemeColors): ViewStyle => ({
  flex: 1,
  backgroundColor: colors.background,
});

/**
 * Helper to create consistent card styles
 */
export const createCardStyle = (colors: ThemeColors): ViewStyle => ({
  backgroundColor: colors.card,
  borderRadius: borderRadius.lg,
  borderWidth: 1,
  borderColor: colors.border,
  ...shadows.sm,
});

// Re-export theme constants for convenience
export { spacing, borderRadius, typography, shadows };
