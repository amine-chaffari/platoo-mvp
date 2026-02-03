import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../services/supabase';
import { User, Post, RootStackParamList } from '../types';
import { useThemeColors } from '../hooks/useThemeColors';
import { SearchInput, Text } from '../components/ui';
import { spacing, typography } from '../theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function SearchScreen() {
  const navigation = useNavigation<NavigationProp>();
  const colors = useThemeColors();
  const [searchQuery, setSearchQuery] = useState('');
  const [creators, setCreators] = useState<User[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);

  const handleSearch = useCallback(async (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setCreators([]);
      setPosts([]);
      return;
    }

    try {
      // TEMPORARILY USING MOCK DATA FOR TESTING
      // Search creators
      // const { data: creatorsData } = await supabase
      //   .from('users')
      //   .select('*')
      //   .or(`username.ilike.%${query}%,bio.ilike.%${query}%`)
      //   .eq('is_creator', true)
      //   .limit(10);

      // setCreators(creatorsData || []);

      // Search posts
      // const { data: postsData } = await supabase
      //   .from('posts')
      //   .select('*, creator:users(*)')
      //   .ilike('caption', `%${query}%`)
      //   .limit(10);

      // setPosts(postsData || []);
      
      // Mock search results
      const mockCreators: User[] = query.toLowerCase().includes('taco') || query.toLowerCase().includes('mexican') ? [
        {
          id: '2',
          email: 'taco@example.com',
          username: 'tacoking',
          full_name: 'Taco Master',
          bio: 'Mexican Street Food',
          is_creator: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ] : [];
      
      const mockPosts: Post[] = query.toLowerCase().includes('ramen') ? [
        {
          id: '1',
          creator_id: '1',
          media_url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
          media_type: 'image',
          caption: 'Tonkotsu Ramen',
          is_premium: false,
          likes_count: 1200,
          comments_count: 89,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          creator: {
            id: '1',
            email: 'chef@example.com',
            username: 'chefmaria',
            is_creator: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        },
      ] : [];
      
      setCreators(mockCreators);
      setPosts(mockPosts);
    } catch (error) {
      console.error('Error searching:', error);
    }
  }, []);

  const screenStyles = useMemo(() => createStyles(colors), [colors]);

  const renderCreator = useCallback(({ item }: { item: User }) => (
    <TouchableOpacity
      style={screenStyles.resultItem}
      onPress={() => navigation.navigate('CreatorProfile', { userId: item.id })}
      activeOpacity={0.7}
    >
      <View style={screenStyles.resultContent}>
        <Text size="base" weight="semibold">{item.username}</Text>
        <Text size="sm" color="secondary">{item.bio || 'Food creator'}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
    </TouchableOpacity>
  ), [navigation, screenStyles, colors]);

  const renderPost = useCallback(({ item }: { item: Post }) => (
    <TouchableOpacity style={screenStyles.postResult} activeOpacity={0.7}>
      <Text size="sm" numberOfLines={2}>{item.caption}</Text>
      <Text size="xs" color="secondary">by @{item.creator?.username}</Text>
    </TouchableOpacity>
  ), [screenStyles]);

  const keyExtractorCreator = useCallback((item: User) => item.id, []);
  const keyExtractorPost = useCallback((item: Post) => item.id, []);

  return (
    <SafeAreaView style={screenStyles.container}>
      <View style={screenStyles.header}>
        <SearchInput
          value={searchQuery}
          onChangeText={handleSearch}
          placeholder="Search creators, dishes, restaurants"
          autoFocus
        />
      </View>

      {searchQuery.length > 0 && (
        <View style={screenStyles.results}>
          {creators.length > 0 && (
            <>
              <Text size="lg" weight="semibold" style={screenStyles.sectionTitle}>
                Creators
              </Text>
              <FlatList
                data={creators}
                renderItem={renderCreator}
                keyExtractor={keyExtractorCreator}
                scrollEnabled={false}
              />
            </>
          )}
          {posts.length > 0 && (
            <>
              <Text size="lg" weight="semibold" style={screenStyles.sectionTitle}>
                Posts
              </Text>
              <FlatList
                data={posts}
                renderItem={renderPost}
                keyExtractor={keyExtractorPost}
                scrollEnabled={false}
              />
            </>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const createStyles = (colors: ReturnType<typeof useThemeColors>) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      padding: spacing.xl,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    results: {
      padding: spacing.xl,
    },
    sectionTitle: {
      marginBottom: spacing.md,
      marginTop: spacing.sm,
    },
    resultItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    resultContent: {
      flex: 1,
      gap: spacing.xs,
    },
    postResult: {
      paddingVertical: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      gap: spacing.xs,
    },
  });
