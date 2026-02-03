import React from 'react';
import { Image, View, StyleSheet, ViewStyle, ImageStyle } from 'react-native';
import { useThemeColors } from '../../hooks/useThemeColors';
import { spacing } from '../../theme';

export interface AvatarProps {
  uri?: string;
  size?: number;
  style?: ViewStyle | ImageStyle;
  fallback?: React.ReactNode;
}

export const Avatar: React.FC<AvatarProps> = ({
  uri,
  size = 40,
  style,
  fallback,
}) => {
  const colors = useThemeColors();
  const styles = createStyles(colors, size);

  if (!uri && !fallback) {
    return (
      <View style={[styles.container, styles.placeholder, style]}>
        {/* Placeholder circle */}
      </View>
    );
  }

  if (!uri && fallback) {
    return <View style={[styles.container, style]}>{fallback}</View>;
  }

  return (
    <Image
      source={{ uri: uri || 'https://via.placeholder.com/40' }}
      style={[styles.container, styles.image, style] as ImageStyle}
      defaultSource={{ uri: 'https://via.placeholder.com/40' }}
    />
  );
};

const createStyles = (colors: ReturnType<typeof useThemeColors>, size: number) =>
  StyleSheet.create({
    container: {
      width: size,
      height: size,
      borderRadius: size / 2,
      overflow: 'hidden',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    placeholder: {
      backgroundColor: colors.muted,
    },
  });
