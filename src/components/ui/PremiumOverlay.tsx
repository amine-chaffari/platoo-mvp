import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useThemeColors } from '../../hooks/useThemeColors';
import { spacing, borderRadius, typography, shadows } from '../../theme';

export interface PremiumOverlayProps {
  onSubscribe: () => void;
  text?: string;
}

export const PremiumOverlay = memo<PremiumOverlayProps>(({
  onSubscribe,
  text = 'Subscribe to unlock',
}) => {
  const colors = useThemeColors();
  const styles = createStyles(colors);

  return (
    <View style={styles.overlay}>
      <BlurView intensity={30} style={styles.blurOverlay}>
        <TouchableOpacity
          style={styles.unlockButton}
          onPress={onSubscribe}
          activeOpacity={0.8}
        >
          <Ionicons name="lock-closed" size={18} color={colors.background} />
          <Text style={styles.unlockText}>{text}</Text>
        </TouchableOpacity>
      </BlurView>
    </View>
  );
});

PremiumOverlay.displayName = 'PremiumOverlay';

const createStyles = (colors: ReturnType<typeof useThemeColors>) =>
  StyleSheet.create({
    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.15)',
      zIndex: 10,
    },
    blurOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
    },
    unlockButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.primary,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.md,
      borderRadius: borderRadius.md,
      gap: spacing.sm,
      ...shadows.lg,
      minWidth: 200,
      justifyContent: 'center',
    },
    unlockText: {
      color: colors.background,
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.semibold,
    },
  });
