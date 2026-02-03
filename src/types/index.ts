/**
 * User/Profile types
 */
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

/**
 * Post types
 */
export type MediaType = 'image' | 'video';

export interface Post {
  id: string;
  creator_id: string;
  media_url: string;
  media_type: MediaType;
  caption?: string;
  is_premium: boolean;
  likes_count: number;
  comments_count: number;
  created_at: string;
  updated_at: string;
  creator?: User;
}

/**
 * Comment types
 */
export interface Comment {
  id: string;
  post_id: string;
  user_id: string;
  content: string;
  created_at: string;
  updated_at?: string;
  user?: User;
}

/**
 * Subscription types
 */
export type SubscriptionStatus = 'active' | 'canceled' | 'past_due';

export interface Subscription {
  id: string;
  subscriber_id: string;
  creator_id: string;
  stripe_subscription_id: string;
  status: SubscriptionStatus;
  current_period_end: string;
  created_at: string;
  creator?: User;
}

/**
 * Follow types
 */
export interface Follow {
  id: string;
  follower_id: string;
  following_id: string;
  created_at: string;
}

// Re-export navigation types
export type { RootStackParamList, MainTabParamList } from './navigation';
