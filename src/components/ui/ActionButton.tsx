import React, { memo } from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '../../hooks/useThemeColors';
import { spacing, typography } from '../../theme';

export interface ActionButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  label?: string | number;
  onPress: () => void;
  active?: boolean;
  activeColor?: string;
  style?: ViewStyle;
  iconSize?: number;
}

export const ActionButton = memo<ActionButtonProps>(({
  icon,
  label,
  onPress,
  active = false,
  activeColor,
  style,
  iconSize = 24,
}) => {
  const colors = useThemeColors();
  const styles = createStyles(colors, active, activeColor || colors.primary);

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Ionicons
        name={icon}
        size={iconSize}
        color={active ? styles.iconColor.color : colors.text}
      />
      {label !== undefined && (
        <Text style={[styles.label, active && styles.labelActive]}>
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
});

ActionButton.displayName = 'ActionButton';

const createStyles = (
  colors: ReturnType<typeof useThemeColors>,
  active: boolean,
  activeColor: string
) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    label: {
      fontSize: typography.sizes.sm,
      color: colors.text,
    },
    labelActive: {
      color: activeColor,
    },
    iconColor: {
      color: activeColor,
    },
  });
