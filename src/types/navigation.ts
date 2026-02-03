import { NavigatorScreenParams } from '@react-navigation/native';

/**
 * Navigation parameter types
 */
export type RootStackParamList = {
  Auth: undefined;
  Onboarding: undefined;
  RoleSelection: undefined;
  Main: NavigatorScreenParams<MainTabParamList>;
  Login: undefined;
  Signup: { role?: 'user' | 'creator' };
  CreatePost: { type?: 'photo' | 'video' | 'recipe' };
  CreatorProfile: { userId: string };
  UserProfile: { userId: string };
  Search: undefined;
  PostDetail: { postId: string };
};

export type MainTabParamList = {
  Home: undefined;
  Discover: undefined;
  Create: undefined;
  Subscriptions: undefined;
  Profile: undefined;
};

/**
 * Navigation prop types
 */
export type RootStackNavigationProp = import('@react-navigation/native-stack').NativeStackNavigationProp<RootStackParamList>;
export type MainTabNavigationProp = import('@react-navigation/bottom-tabs').BottomTabNavigationProp<MainTabParamList>;
