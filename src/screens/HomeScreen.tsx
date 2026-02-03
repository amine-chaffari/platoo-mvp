import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../services/supabase';
import { Post } from '../types';
import Header from '../components/Header';
import { useThemeColors } from '../hooks/useThemeColors';
import { PostCard } from '../components/post';
import { spacing } from '../theme';

export default function HomeScreen() {
  const colors = useThemeColors();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = useCallback(async () => {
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
  }, []);

  const renderPost = useCallback(({ item }: { item: Post }) => {
    return <PostCard post={item} />;
  }, []);

  const keyExtractor = useCallback((item: Post) => item.id, []);

  const screenStyles = useMemo(() => createScreenStyles(colors), [colors]);

  return (
    <SafeAreaView style={screenStyles.container}>
      <Header title="Home" />
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={keyExtractor}
        refreshing={loading}
        onRefresh={loadPosts}
        contentContainerStyle={screenStyles.listContent}
        removeClippedSubviews
        maxToRenderPerBatch={10}
        windowSize={10}
      />
    </SafeAreaView>
  );
}

const createScreenStyles = (colors: ReturnType<typeof useThemeColors>) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    listContent: {
      padding: spacing.lg,
      paddingBottom: 100, // Space for bottom nav
    },
  });
