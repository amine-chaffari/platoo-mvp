import React, { useEffect, useState } from 'react';
import { Platform, View, StyleSheet, Linking } from 'react-native';
import { NavigationContainer, LinkingOptions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getSession } from '../services/supabase';
import { RootStackParamList, MainTabParamList } from '../types';
import Sidebar from '../components/Sidebar';
import { SidebarProvider, useSidebar } from '../contexts/SidebarContext';
import { useThemeColors } from '../hooks/useThemeColors';

// Screens
import OnboardingScreen from '../screens/OnboardingScreen';
import RoleSelectionScreen from '../screens/RoleSelectionScreen';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import DiscoverScreen from '../screens/DiscoverScreen';
import CreateScreen from '../screens/CreateScreen';
import SubscriptionsScreen from '../screens/SubscriptionsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CreatePostScreen from '../screens/CreatePostScreen';
import SearchScreen from '../screens/SearchScreen';
import CreatorProfileScreen from '../screens/CreatorProfileScreen';
import PostDetailScreen from '../screens/PostDetailScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// Linking configuration for URL routing (web)
const linking: LinkingOptions<RootStackParamList> = {
  prefixes: Platform.OS === 'web' ? ['/'] : ['platoo://'],
  config: {
    screens: {
      // Auth screens
      Onboarding: 'onboarding',
      RoleSelection: 'role-selection',
      Login: 'login',
      Signup: {
        path: 'signup',
        parse: {
          role: (role: string) => role as 'user' | 'creator',
        },
      },
      // Main app
      Main: {
        screens: {
          Home: 'home',
          Discover: 'discover',
          Create: 'create',
          Subscriptions: 'subscriptions',
          Profile: 'profile',
        },
      },
      // Stack screens
      CreatePost: {
        path: 'create-post',
        parse: {
          type: (type: string) => type as 'photo' | 'video' | 'recipe',
        },
      },
      Search: 'search',
      CreatorProfile: {
        path: 'creator/:userId',
        parse: {
          userId: (userId: string) => userId,
        },
      },
      UserProfile: {
        path: 'user/:userId',
        parse: {
          userId: (userId: string) => userId,
        },
      },
      PostDetail: {
        path: 'post/:postId',
        parse: {
          postId: (postId: string) => postId,
        },
      },
    },
  },
};

function MainTabs() {
  const insets = useSafeAreaInsets();
  const colors = useThemeColors();
  const isWeb = Platform.OS === 'web';
  
  // For web, hide tab bar and use sidebar instead
  const tabBarStyle = isWeb ? { display: 'none' as const } : {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: Math.max(insets.bottom, 8),
    paddingTop: 8,
    height: 70 + Math.max(insets.bottom - 8, 0),
    backgroundColor: colors.card,
    elevation: 0,
    shadowOpacity: 0,
  };
  
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Discover') {
            iconName = focused ? 'compass' : 'compass-outline';
          } else if (route.name === 'Create') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          } else if (route.name === 'Subscriptions') {
            iconName = focused ? 'tv' : 'tv-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        headerShown: false,
        tabBarStyle,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        tabBarIconStyle: {
          marginBottom: 4,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Discover" component={DiscoverScreen} />
      <Tab.Screen name="Create" component={CreateScreen} />
      <Tab.Screen name="Subscriptions" component={SubscriptionsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// Web layout wrapper with sidebar
function WebLayout({ children }: { children: React.ReactNode }) {
  const { isOpen, isMobile, closeSidebar } = useSidebar();

  if (Platform.OS !== 'web') {
    return <>{children}</>;
  }

  return (
    <View style={styles.webLayout}>
      <Sidebar
        isOpen={!isMobile || isOpen}
        onClose={closeSidebar}
        isMobile={isMobile}
      />
      <View style={[styles.webContent, isMobile && styles.webContentMobile]}>
        {children}
      </View>
    </View>
  );
}

function AppNavigatorContent() {
  // TEMPORARILY SKIPPING AUTH FOR TESTING - Set to true to see main app
  // Simplified to always show main app for testing
  const isAuthenticated = true;
  const hasSeenOnboarding = false;

  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <>
            {!hasSeenOnboarding && (
              <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            )}
            <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Signup" component={SignupScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Main">
              {() => (
                <WebLayout>
                  <MainTabs />
                </WebLayout>
              )}
            </Stack.Screen>
            <Stack.Screen 
              name="CreatePost" 
              component={CreatePostScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen name="Search" component={SearchScreen} />
            <Stack.Screen name="CreatorProfile" component={CreatorProfileScreen} />
            <Stack.Screen name="UserProfile" component={CreatorProfileScreen} />
            <Stack.Screen
              name="PostDetail"
              component={PostDetailScreen}
              options={{
                presentation: Platform.OS === 'web' ? 'card' : 'modal',
                headerShown: false,
              }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function AppNavigator() {
  return (
    <SidebarProvider>
      <AppNavigatorContent />
    </SidebarProvider>
  );
}

const styles = StyleSheet.create({
  webLayout: {
    flexDirection: 'row',
    flex: 1,
    position: 'relative',
    ...(Platform.OS === 'web' ? { height: '100vh' as any } : {}),
  },
  webContent: {
    flex: 1,
    marginLeft: Platform.OS === 'web' ? 250 : 0,
    ...(Platform.OS === 'web' ? { width: 'calc(100% - 250px)' as any } : {}),
  },
  webContentMobile: {
    marginLeft: 0,
    ...(Platform.OS === 'web' ? { width: '100%' as any } : {}),
  },
});
