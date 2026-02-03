import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useThemeColors } from '../../hooks/useThemeColors';
import { spacing, borderRadius, shadows } from '../../theme';

export interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: keyof typeof spacing;
  shadow?: keyof typeof shadows;
  variant?: 'default' | 'outlined';
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  padding = 'lg',
  shadow,
  variant = 'default',
}) => {
  const colors = useThemeColors();
  const styles = createStyles(colors, padding, shadow, variant);

  return <View style={[styles.card, style]}>{children}</View>;
};

const createStyles = (
  colors: ReturnType<typeof useThemeColors>,
  padding: keyof typeof spacing,
  shadow: keyof typeof shadows | undefined,
  variant: CardProps['variant']
) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.card,
      borderRadius: borderRadius.lg,
      padding: spacing[padding],
      ...(variant === 'outlined' && {
        borderWidth: 1,
        borderColor: colors.border,
      }),
      ...(shadow && shadows[shadow]),
    },
  });
