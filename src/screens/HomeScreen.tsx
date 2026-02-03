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
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { supabase } from '../services/supabase';
import { Post } from '../types';
import { RootStackParamList } from '../types';
import Header from '../components/Header';
import { useThemeColors } from '../hooks/useThemeColors';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// PostCard component to properly use hooks
function PostCard({ post }: { post: Post }) {
  const navigation = useNavigation<NavigationProp>();
  const colors = useThemeColors();
  const isPremium = post.is_premium;
  const isSubscribed = false; // In real app, check subscription status
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handlePostPress = () => {
    // Don't navigate if premium and not subscribed
    if (isPremium && !isSubscribed) {
      return;
    }
    navigation.navigate('PostDetail', { postId: post.id });
  };

  const handleSubscribe = () => {
    // Navigate to creator profile or subscription screen
    if (post.creator_id) {
      navigation.navigate('CreatorProfile', { userId: post.creator_id });
    }
  };

  const postStyles = createPostStyles(colors);

  return (
    <TouchableOpacity
      style={postStyles.postContainer}
      onPress={handlePostPress}
      activeOpacity={0.95}
      disabled={isPremium && !isSubscribed}
    >
      {/* Creator Header */}
      <View style={postStyles.postHeader}>
        <Image
          source={{ uri: post.creator?.avatar_url || 'https://via.placeholder.com/40' }}
          style={postStyles.avatar}
        />
        <View style={postStyles.userInfo}>
          <Text style={postStyles.username}>{post.creator?.full_name || post.creator?.username || 'Unknown'}</Text>
          <Text style={postStyles.handle}>@{post.creator?.username || 'unknown'}</Text>
        </View>
      </View>

      {/* Media */}
      <View style={postStyles.mediaContainer}>
        {post.media_type === 'image' ? (
          <Image
            source={{ uri: post.media_url }}
            style={[
              postStyles.media,
              isPremium && !isSubscribed && postStyles.mediaBlurred,
            ]}
            blurRadius={isPremium && !isSubscribed ? 8 : 0}
          />
        ) : (
          <View style={postStyles.videoPlaceholder}>
            <Ionicons name="play-circle" size={48} color={colors.primary} />
          </View>
        )}

        {isPremium && !isSubscribed && (
          <View style={postStyles.premiumOverlay}>
            <BlurView intensity={30} style={postStyles.blurOverlay}>
              <TouchableOpacity
                style={postStyles.unlockButton}
                onPress={handleSubscribe}
                activeOpacity={0.8}
              >
                <Ionicons name="lock-closed" size={18} color={colors.background} />
                <Text style={postStyles.unlockText}>Subscribe to unlock</Text>
              </TouchableOpacity>
            </BlurView>
          </View>
        )}
      </View>

      {/* Actions */}
      <View style={postStyles.postActions}>
        <View style={postStyles.actionRow}>
          <TouchableOpacity
            style={postStyles.actionButton}
            onPress={() => setIsLiked(!isLiked)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isLiked ? 'heart' : 'heart-outline'}
              size={24}
              color={isLiked ? colors.primary : colors.text}
            />
            <Text style={[postStyles.actionText, isLiked && postStyles.actionTextActive]}>
              {post.likes_count}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={postStyles.actionButton}
            activeOpacity={0.7}
            onPress={handlePostPress}
          >
            <Ionicons name="chatbubble-outline" size={24} color={colors.text} />
            <Text style={postStyles.actionText}>{post.comments_count}</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={() => setIsSaved(!isSaved)}
          activeOpacity={0.7}
        >
          <Ionicons
            name={isSaved ? 'bookmark' : 'bookmark-outline'}
            size={24}
            color={isSaved ? colors.primary : colors.text}
          />
        </TouchableOpacity>
      </View>

      {/* Caption */}
      <View style={postStyles.captionContainer}>
        <Text style={postStyles.caption}>
          <Text style={postStyles.captionUsername}>{post.creator?.username || 'unknown'}</Text>
          {' '}
          {post.caption}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const colors = useThemeColors();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      // TEMPORARILY USING MOCK DATA FOR TESTING
      // In a real app, this would fetch posts from followed creators
      // const { data, error } = await supabase
      //   .from('posts')
      //   .select('*, creator:users(*)')
      //   .eq('is_premium', false)
      //   .order('created_at', { ascending: false })
      //   .limit(20);

      // if (error) throw error;
      // setPosts(data || []);
      
      // Mock data for testing
      const mockPosts: Post[] = [
        {
          id: '1',
          creator_id: '1',
          media_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
          media_type: 'image',
          caption: 'Delicious pasta with fresh ingredients! 🍝',
          is_premium: false,
          likes_count: 567,
          comments_count: 45,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          creator: {
            id: '1',
            email: 'taco@example.com',
            username: 'tacoking',
            full_name: 'Taco Master',
            is_creator: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        },
        {
          id: '2',
          creator_id: '2',
          media_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
          media_type: 'image',
          caption: 'Secret recipe for authentic street tacos! Full recipe and technique available for subscribers only',
          is_premium: true,
          likes_count: 567,
          comments_count: 45,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          creator: {
            id: '2',
            email: 'taco@example.com',
            username: 'tacoking',
            full_name: 'Taco Master',
            is_creator: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        },
        {
          id: '3',
          creator_id: '3',
          media_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
          media_type: 'image',
          caption: 'Homemade pizza night! 🍕',
          is_premium: false,
          likes_count: 234,
          comments_count: 12,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          creator: {
            id: '3',
            email: 'sweet@example.com',
            username: 'sweettreats',
            full_name: 'Sweet Treats',
            is_creator: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        },
      ];
      setPosts(mockPosts);
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderPost = ({ item }: { item: Post }) => {
    return <PostCard post={item} />;
  };

  const screenStyles = createScreenStyles(colors);

  return (
    <SafeAreaView style={screenStyles.container}>
      <Header title="Home" />
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        refreshing={loading}
        onRefresh={loadPosts}
        contentContainerStyle={screenStyles.listContent}
      />
    </SafeAreaView>
  );
}

const createScreenStyles = (colors: {
  background: string;
  card: string;
  border: string;
}) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100, // Space for bottom nav
  },
});

const createPostStyles = (colors: {
  card: string;
  border: string;
  text: string;
  textSecondary: string;
  primary: string;
  background: string;
}) => StyleSheet.create({
  postContainer: {
    backgroundColor: colors.card,
    borderRadius: 16, // rounded-2xl
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  handle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  mediaContainer: {
    position: 'relative',
    width: '100%',
    aspectRatio: 1,
  },
  media: {
    width: '100%',
    height: '100%',
  },
  mediaBlurred: {
    opacity: 0.85,
  },
  videoPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  premiumOverlay: {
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
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12, // rounded-xl
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    minWidth: 200,
    justifyContent: 'center',
  },
  unlockText: {
    color: colors.background,
    fontSize: 15,
    fontWeight: '600',
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionText: {
    fontSize: 14,
    color: colors.text,
  },
  actionTextActive: {
    color: colors.primary,
  },
  captionContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  caption: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  captionUsername: {
    fontWeight: '600',
  },
});
