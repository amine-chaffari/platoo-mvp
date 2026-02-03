import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../services/supabase';
import { User, Post } from '../types';
import { RootStackParamList } from '../types';
import { useThemeColors } from '../hooks/useThemeColors';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function SearchScreen() {
  const navigation = useNavigation<NavigationProp>();
  const colors = useThemeColors();
  const [searchQuery, setSearchQuery] = useState('');
  const [creators, setCreators] = useState<User[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);

  const handleSearch = async (query: string) => {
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
  };

  const screenStyles = createStyles(colors);

  const renderCreator = ({ item }: { item: User }) => (
    <TouchableOpacity
      style={screenStyles.resultItem}
      onPress={() => navigation.navigate('CreatorProfile', { userId: item.id })}
    >
      <View style={screenStyles.resultContent}>
        <Text style={screenStyles.resultTitle}>{item.username}</Text>
        <Text style={screenStyles.resultSubtitle}>{item.bio || 'Food creator'}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
    </TouchableOpacity>
  );

  const renderPost = ({ item }: { item: Post }) => (
    <TouchableOpacity style={screenStyles.postResult}>
      <Text style={screenStyles.postCaption} numberOfLines={2}>
        {item.caption}
      </Text>
      <Text style={screenStyles.postCreator}>by @{item.creator?.username}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={screenStyles.container}>
      <View style={screenStyles.header}>
        <View style={screenStyles.searchContainer}>
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <TextInput
            style={screenStyles.searchInput}
            placeholder="Search creators, dishes, restaurants"
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={handleSearch}
            autoFocus
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {searchQuery.length > 0 && (
        <View style={screenStyles.results}>
          {creators.length > 0 && (
            <>
              <Text style={screenStyles.sectionTitle}>Creators</Text>
              <FlatList
                data={creators}
                renderItem={renderCreator}
                keyExtractor={(creator) => creator.id}
                scrollEnabled={false}
              />
            </>
          )}
          {posts.length > 0 && (
            <>
              <Text style={screenStyles.sectionTitle}>Posts</Text>
              <FlatList
                data={posts}
                renderItem={renderPost}
                keyExtractor={(post) => post.id}
                scrollEnabled={false}
              />
            </>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const createStyles = (colors: {
  background: string;
  card: string;
  border: string;
  text: string;
  textSecondary: string;
}) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
  results: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
    marginTop: 8,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  resultContent: {
    flex: 1,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  resultSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  postResult: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  postCaption: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 4,
  },
  postCreator: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});
