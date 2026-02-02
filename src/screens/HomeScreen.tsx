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
import { Colors } from '../constants/colors';
import { RootStackParamList } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// PostCard component to properly use hooks
function PostCard({ post }: { post: Post }) {
  const isPremium = post.is_premium;
  const isSubscribed = false; // In real app, check subscription status
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  return (
    <View style={styles.postContainer}>
      {/* Creator Header */}
      <View style={styles.postHeader}>
        <Image
          source={{ uri: post.creator?.avatar_url || 'https://via.placeholder.com/40' }}
          style={styles.avatar}
        />
        <View style={styles.userInfo}>
          <Text style={styles.username}>{post.creator?.full_name || post.creator?.username || 'Unknown'}</Text>
          <Text style={styles.handle}>@{post.creator?.username || 'unknown'}</Text>
        </View>
      </View>

      {/* Media */}
      <View style={styles.mediaContainer}>
        {post.media_type === 'image' ? (
          <Image source={{ uri: post.media_url }} style={styles.media} />
        ) : (
          <View style={styles.videoPlaceholder}>
            <Ionicons name="play-circle" size={48} color={Colors.primary} />
          </View>
        )}

        {isPremium && !isSubscribed && (
          <View style={styles.premiumOverlay}>
            <BlurView intensity={20} style={styles.blurOverlay}>
              <TouchableOpacity style={styles.unlockButton} activeOpacity={0.8}>
                <Ionicons name="lock-closed" size={16} color={Colors.background} />
                <Text style={styles.unlockText}>Unlock for subscribers</Text>
              </TouchableOpacity>
            </BlurView>
          </View>
        )}
      </View>

      {/* Actions */}
      <View style={styles.postActions}>
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setIsLiked(!isLiked)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isLiked ? 'heart' : 'heart-outline'}
              size={24}
              color={isLiked ? Colors.primary : Colors.text}
            />
            <Text style={[styles.actionText, isLiked && styles.actionTextActive]}>
              {post.likes_count}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} activeOpacity={0.7}>
            <Ionicons name="chatbubble-outline" size={24} color={Colors.text} />
            <Text style={styles.actionText}>{post.comments_count}</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={() => setIsSaved(!isSaved)}
          activeOpacity={0.7}
        >
          <Ionicons
            name={isSaved ? 'bookmark' : 'bookmark-outline'}
            size={24}
            color={isSaved ? Colors.primary : Colors.text}
          />
        </TouchableOpacity>
      </View>

      {/* Caption */}
      <View style={styles.captionContainer}>
        <Text style={styles.caption}>
          <Text style={styles.captionUsername}>{post.creator?.username || 'unknown'}</Text>
          {' '}
          {post.caption}
        </Text>
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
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
          caption: 'Homemade pizza night! 🍕',
          is_premium: false,
          likes_count: 234,
          comments_count: 12,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          creator: {
            id: '2',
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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Home</Text>
      </View>
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        refreshing={loading}
        onRefresh={loadPosts}
        contentContainerStyle={styles.listContent}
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
    padding: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.card,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100, // Space for bottom nav
  },
  postContainer: {
    backgroundColor: Colors.card,
    borderRadius: 16, // rounded-2xl
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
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
    color: Colors.text,
  },
  handle: {
    fontSize: 12,
    color: Colors.textSecondary,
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
  videoPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  premiumOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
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
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12, // rounded-xl
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  unlockText: {
    color: Colors.background,
    fontSize: 14,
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
    color: Colors.text,
  },
  actionTextActive: {
    color: Colors.primary,
  },
  captionContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  caption: {
    fontSize: 14,
    color: Colors.text,
    lineHeight: 20,
  },
  captionUsername: {
    fontWeight: '600',
  },
});
