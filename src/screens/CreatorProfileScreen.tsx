import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../services/supabase';
import { User, Post } from '../types';
import { Colors } from '../constants/colors';
import { RootStackParamList } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RoutePropType = RouteProp<RootStackParamList, 'CreatorProfile'>;

export default function CreatorProfileScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const { userId } = route.params;

  const [creator, setCreator] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    loadCreatorProfile();
    checkSubscription();
  }, [userId]);

  const loadCreatorProfile = async () => {
    try {
      // TEMPORARILY USING MOCK DATA FOR TESTING
      // const { data, error } = await supabase
      //   .from('users')
      //   .select('*')
      //   .eq('id', userId)
      //   .single();

      // if (error) throw error;
      // setCreator(data);

      // const { data: postsData, error: postsError } = await supabase
      //   .from('posts')
      //   .select('*')
      //   .eq('creator_id', userId)
      //   .order('created_at', { ascending: false });

      // if (postsError) throw postsError;
      // setPosts(postsData || []);
      
      // Mock creator data
      const mockCreator: User = {
        id: userId,
        email: 'chef@example.com',
        username: 'chefmaria',
        full_name: 'Chef Maria',
        bio: 'Mediterranean cuisine specialist • Cooking with love ❤️ • Sharing recipes & techniques',
        is_creator: true,
        subscription_price: 9.99,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      setCreator(mockCreator);

      const mockPosts: Post[] = [
        {
          id: '1',
          creator_id: userId,
          media_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
          media_type: 'image',
          caption: 'Delicious pasta',
          is_premium: false,
          likes_count: 567,
          comments_count: 45,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        {
          id: '2',
          creator_id: userId,
          media_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
          media_type: 'image',
          caption: 'Homemade pizza',
          is_premium: true,
          likes_count: 234,
          comments_count: 12,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ];
      setPosts(mockPosts);
    } catch (error) {
      console.error('Error loading creator profile:', error);
    }
  };

  const checkSubscription = async () => {
    try {
      // TEMPORARILY SKIPPING SUBSCRIPTION CHECK FOR TESTING
      // const { data: { user } } = await supabase.auth.getUser();
      // if (!user) return;

      // const { data } = await supabase
      //   .from('subscriptions')
      //   .select('*')
      //   .eq('subscriber_id', user.id)
      //   .eq('creator_id', userId)
      //   .eq('status', 'active')
      //   .single();

      // setIsSubscribed(!!data);
      setIsSubscribed(false); // Mock: not subscribed
    } catch (error) {
      setIsSubscribed(false);
    }
  };

  const handleSubscribe = () => {
    // Navigate to subscription flow
    // In real app, this would integrate with Stripe
    navigation.goBack();
  };

  const renderPost = ({ item }: { item: Post }) => (
    <TouchableOpacity style={styles.postItem}>
      <Image
        source={{ uri: item.media_url || 'https://via.placeholder.com/120' }}
        style={styles.postImage}
      />
      {item.is_premium && !isSubscribed && (
        <View style={styles.lockOverlay}>
          <Ionicons name="lock-closed" size={20} color={Colors.background} />
        </View>
      )}
    </TouchableOpacity>
  );

  if (!creator) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Loading...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{creator.username}</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.profileSection}>
        <Image
          source={{ uri: creator.avatar_url || 'https://via.placeholder.com/80' }}
          style={styles.avatar}
        />
        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{posts.length}</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>
      </View>

      <View style={styles.profileInfo}>
        <Text style={styles.name}>{creator.full_name || creator.username}</Text>
        <Text style={styles.bio}>{creator.bio || 'No bio yet'}</Text>
        {creator.subscription_price && (
          <Text style={styles.price}>
            ${creator.subscription_price.toFixed(2)}/month
          </Text>
        )}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.button, styles.followButton]}
            onPress={() => setIsFollowing(!isFollowing)}
          >
            <Text style={styles.followButtonText}>
              {isFollowing ? 'Following' : 'Follow'}
            </Text>
          </TouchableOpacity>
          {creator.is_creator && creator.subscription_price && (
            <TouchableOpacity
              style={[styles.button, styles.subscribeButton]}
              onPress={handleSubscribe}
            >
              <Text style={styles.subscribeButtonText}>
                {isSubscribed ? 'Subscribed' : 'Subscribe'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity style={[styles.tab, styles.tabActive]}>
          <Ionicons name="grid" size={24} color={Colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Ionicons name="bookmark-outline" size={24} color={Colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Ionicons name="people-outline" size={24} color={Colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        numColumns={3}
        contentContainerStyle={styles.postsGrid}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
  },
  placeholder: {
    width: 24,
  },
  profileSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 20,
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 20,
  },
  stats: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  profileInfo: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  bio: {
    fontSize: 14,
    color: Colors.text,
    marginBottom: 8,
    lineHeight: 20,
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  followButton: {
    backgroundColor: Colors.card,
  },
  followButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  subscribeButton: {
    backgroundColor: Colors.primary,
  },
  subscribeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.background,
  },
  tabs: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: Colors.primary,
  },
  postsGrid: {
    padding: 2,
  },
  postItem: {
    flex: 1,
    aspectRatio: 1,
    margin: 1,
    position: 'relative',
  },
  postImage: {
    width: '100%',
    height: '100%',
  },
  lockOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
