import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Dimensions,
} from 'react-native';
import { useNavigation, useNavigationState } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList, MainTabParamList } from '../types';
import { useThemeColors } from '../hooks/useThemeColors';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface SidebarItem {
  name: keyof MainTabParamList;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconOutline: keyof typeof Ionicons.glyphMap;
}

const sidebarItems: SidebarItem[] = [
  { name: 'Home', label: 'Home', icon: 'home', iconOutline: 'home-outline' },
  { name: 'Discover', label: 'Discover', icon: 'compass', iconOutline: 'compass-outline' },
  { name: 'Create', label: 'Create', icon: 'add-circle', iconOutline: 'add-circle-outline' },
  { name: 'Subscriptions', label: 'Subscriptions', icon: 'tv', iconOutline: 'tv-outline' },
  { name: 'Profile', label: 'Profile', icon: 'person', iconOutline: 'person-outline' },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  isMobile?: boolean;
}

export default function Sidebar({ isOpen = true, onClose, isMobile = false }: SidebarProps) {
  const navigation = useNavigation<NavigationProp>();
  const colors = useThemeColors();
  
  // Get current route from navigation state
  const navigationState = useNavigationState((state) => state);
  const mainRoute = navigationState?.routes?.find((r) => r.name === 'Main');
  const tabState = mainRoute?.state;
  const currentRoute = (tabState?.routes?.[tabState?.index || 0]?.name as keyof MainTabParamList) || 'Home';

  const handleNavigate = (screenName: keyof MainTabParamList) => {
    navigation.navigate('Main', { screen: screenName });
    // Close sidebar on mobile after navigation
    if (isMobile && onClose) {
      onClose();
    }
  };

  return (
    <>
      {/* Backdrop overlay for mobile */}
      {isMobile && isOpen && (
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={onClose}
        />
      )}
      
      {/* Sidebar */}
      <View
        style={[
          styles.container,
          {
            backgroundColor: colors.card,
            borderRightColor: colors.border,
          },
          isMobile && styles.containerMobile,
          isMobile && !isOpen && styles.containerHidden,
        ]}
      >
        {/* Close button for mobile */}
        {isMobile && (
          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
            activeOpacity={0.7}
          >
            <Ionicons name="close" size={24} color={colors.text} />
          </TouchableOpacity>
        )}

        {/* Logo/Brand */}
        <View style={styles.logoContainer}>
          <Text style={[styles.logo, { color: colors.primary }]}>Platoo</Text>
        </View>

        {/* Navigation Items */}
        <View style={styles.navContainer}>
          {sidebarItems.map((item) => {
            const isActive = currentRoute === item.name;
            const iconName = isActive ? item.icon : item.iconOutline;

            return (
              <TouchableOpacity
                key={item.name}
                style={[
                  styles.navItem,
                  isActive && { backgroundColor: colors.muted },
                ]}
                onPress={() => handleNavigate(item.name)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={iconName}
                  size={24}
                  color={isActive ? colors.primary : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.navLabel,
                    { color: isActive ? colors.primary : colors.textSecondary },
                    isActive && styles.navLabelActive,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Bottom section - could add more items here */}
        <View style={styles.bottomSection}>
          {/* Add more items like Settings, Logout, etc. */}
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 998,
    ...Platform.select({
      web: {
        position: 'fixed' as any,
      },
    }),
  },
  container: {
    width: 250,
    height: '100%',
    borderRightWidth: 1,
    paddingTop: 20,
    paddingHorizontal: 16,
    ...Platform.select({
      web: {
        position: 'fixed' as any,
        left: 0,
        top: 0,
        bottom: 0,
        zIndex: 999,
      },
    }),
  },
  containerMobile: {
    ...Platform.select({
      web: {
        transform: [{ translateX: 0 }] as any,
        transition: 'transform 0.3s ease-in-out',
      },
    }),
  },
  containerHidden: {
    ...Platform.select({
      web: {
        transform: [{ translateX: -250 }] as any,
      },
    }),
  },
  closeButton: {
    position: 'absolute',
    top: 20,
    right: 16,
    padding: 8,
    zIndex: 1000,
  },
  logoContainer: {
    paddingBottom: 32,
    paddingHorizontal: 12,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  navContainer: {
    flex: 1,
    gap: 4,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    gap: 12,
  },
  navLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  navLabelActive: {
    fontWeight: '600',
  },
  bottomSection: {
    paddingBottom: 20,
  },
});
