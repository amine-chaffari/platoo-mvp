import React, { memo } from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet, TextStyle } from 'react-native';
import { useThemeColors } from '../../hooks/useThemeColors';
import { typography, TypographySize, TypographyWeight } from '../../theme';

export interface TextProps extends RNTextProps {
  size?: TypographySize;
  weight?: TypographyWeight;
  color?: 'primary' | 'secondary' | 'text' | 'error' | 'success' | 'accent';
  style?: TextStyle;
}

export const Text = memo<TextProps>(({
  size = 'base',
  weight = 'normal',
  color = 'text',
  style,
  children,
  ...props
}) => {
  const colors = useThemeColors();
  const styles = createStyles(colors, size, weight, color);

  return (
    <RNText style={[styles.text, style]} {...props}>
      {children}
    </RNText>
  );
});

Text.displayName = 'Text';

const createStyles = (
  colors: ReturnType<typeof useThemeColors>,
  size: TypographySize,
  weight: TypographyWeight,
  color: TextProps['color']
) => {
  const colorMap = {
    primary: colors.primary,
    secondary: colors.textSecondary,
    text: colors.text,
    error: colors.error,
    success: colors.success,
    accent: colors.accent,
  };

  return StyleSheet.create({
    text: {
      fontSize: typography.sizes[size],
      fontWeight: typography.weights[weight],
      color: colorMap[color!],
      lineHeight: typography.lineHeights.normal * typography.sizes[size],
    },
  });
};
