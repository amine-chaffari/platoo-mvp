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
    const isPremium = item.is_premium;
    const isSubscribed = false; // In real app, check subscription status

    return (
      <View style={styles.postContainer}>
        <View style={styles.postHeader}>
          <Image
            source={{ uri: item.creator?.avatar_url || 'https://via.placeholder.com/40' }}
            style={styles.avatar}
          />
          <View style={styles.userInfo}>
            <Text style={styles.username}>{item.creator?.username || 'Unknown'}</Text>
            <Text style={styles.handle}>@{item.creator?.username || 'unknown'}</Text>
          </View>
        </View>

        <View style={styles.mediaContainer}>
          {item.media_type === 'image' ? (
            <Image source={{ uri: item.media_url }} style={styles.media} />
          ) : (
            <View style={styles.videoPlaceholder}>
              <Ionicons name="play-circle" size={48} color={Colors.primary} />
            </View>
          )}

          {isPremium && !isSubscribed && (
            <BlurView intensity={20} style={styles.blurOverlay}>
              <TouchableOpacity style={styles.unlockButton}>
                <Ionicons name="lock-closed" size={20} color={Colors.background} />
                <Text style={styles.unlockText}>Unlock for subscribers</Text>
              </TouchableOpacity>
            </BlurView>
          )}
        </View>

        <View style={styles.postActions}>
          <View style={styles.actionRow}>
            <Ionicons name="heart-outline" size={24} color={Colors.text} />
            <Text style={styles.actionText}>{item.likes_count}</Text>
            <Ionicons name="chatbubble-outline" size={24} color={Colors.text} style={styles.actionIcon} />
            <Text style={styles.actionText}>{item.comments_count}</Text>
          </View>
          <Ionicons name="bookmark-outline" size={24} color={Colors.text} />
        </View>

        <Text style={styles.caption}>
          <Text style={styles.captionUsername}>{item.creator?.username || 'unknown'}</Text>
          {' '}
          {item.caption}
        </Text>
      </View>
    );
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
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
  },
  listContent: {
    paddingBottom: 20,
  },
  postContainer: {
    marginBottom: 24,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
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
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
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
    paddingVertical: 12,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionText: {
    fontSize: 14,
    color: Colors.text,
    marginRight: 16,
  },
  actionIcon: {
    marginLeft: 16,
  },
  caption: {
    fontSize: 14,
    color: Colors.text,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  captionUsername: {
    fontWeight: '600',
  },
});
