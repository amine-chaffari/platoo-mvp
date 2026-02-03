import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSidebar } from '../contexts/SidebarContext';
import { useThemeColors } from '../hooks/useThemeColors';

interface HeaderProps {
  title: string;
  rightComponent?: React.ReactNode;
}

export default function Header({ title, rightComponent }: HeaderProps) {
  const { isMobile, toggleSidebar } = useSidebar();
  const colors = useThemeColors();

  return (
    <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.card }]}>
      <View style={styles.leftSection}>
        {isMobile && (
          <TouchableOpacity
            onPress={toggleSidebar}
            style={styles.menuButton}
            activeOpacity={0.7}
          >
            <Ionicons name="menu" size={24} color={colors.text} />
          </TouchableOpacity>
        )}
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      </View>
      {rightComponent && (
        <View style={styles.rightSection}>
          {rightComponent}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuButton: {
    marginRight: 12,
    padding: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
