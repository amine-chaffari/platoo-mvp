export interface User {
  id: string;
  email: string;
  username: string;
  full_name?: string;
  avatar_url?: string;
  bio?: string;
  is_creator: boolean;
  subscription_price?: number;
  stripe_account_id?: string;
  created_at: string;
  updated_at: string;
}

export interface Post {
  id: string;
  creator_id: string;
  media_url: string;
  media_type: 'image' | 'video';
  caption?: string;
  is_premium: boolean;
  likes_count: number;
  comments_count: number;
  created_at: string;
  updated_at: string;
  creator?: User;
}

export interface Subscription {
  id: string;
  subscriber_id: string;
  creator_id: string;
  stripe_subscription_id: string;
  status: 'active' | 'canceled' | 'past_due';
  current_period_end: string;
  created_at: string;
  creator?: User;
}

export interface Follow {
  id: string;
  follower_id: string;
  following_id: string;
  created_at: string;
}

export type RootStackParamList = {
  Auth: undefined;
  Onboarding: undefined;
  RoleSelection: undefined;
  Main: undefined;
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
