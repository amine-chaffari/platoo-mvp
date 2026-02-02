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
import { Colors } from '../constants/colors';
import { RootStackParamList } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function SearchScreen() {
  const navigation = useNavigation<NavigationProp>();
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

  const renderCreator = ({ item }: { item: User }) => (
    <TouchableOpacity
      style={styles.resultItem}
      onPress={() => navigation.navigate('CreatorProfile', { userId: item.id })}
    >
      <View style={styles.resultContent}>
        <Text style={styles.resultTitle}>{item.username}</Text>
        <Text style={styles.resultSubtitle}>{item.bio || 'Food creator'}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
    </TouchableOpacity>
  );

  const renderPost = ({ item }: { item: Post }) => (
    <TouchableOpacity style={styles.postResult}>
      <Text style={styles.postCaption} numberOfLines={2}>
        {item.caption}
      </Text>
      <Text style={styles.postCreator}>by @{item.creator?.username}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={Colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search creators, dishes, restaurants"
            placeholderTextColor={Colors.textSecondary}
            value={searchQuery}
            onChangeText={handleSearch}
            autoFocus
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Ionicons name="close-circle" size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {searchQuery.length > 0 && (
        <FlatList
          data={[
            { type: 'creators', data: creators },
            { type: 'posts', data: posts },
          ]}
          renderItem={({ item }) => (
            <>
              {item.type === 'creators' && item.data.length > 0 && (
                <>
                  <Text style={styles.sectionTitle}>Creators</Text>
                  <FlatList
                    data={item.data}
                    renderItem={renderCreator}
                    keyExtractor={(creator) => creator.id}
                    scrollEnabled={false}
                  />
                </>
              )}
              {item.type === 'posts' && item.data.length > 0 && (
                <>
                  <Text style={styles.sectionTitle}>Posts</Text>
                  <FlatList
                    data={item.data}
                    renderItem={renderPost}
                    keyExtractor={(post) => post.id}
                    scrollEnabled={false}
                  />
                </>
              )}
            </>
          )}
          keyExtractor={(item) => item.type}
          contentContainerStyle={styles.results}
        />
      )}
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
  },
  results: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 12,
    marginTop: 8,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  resultContent: {
    flex: 1,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  resultSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  postResult: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  postCaption: {
    fontSize: 14,
    color: Colors.text,
    marginBottom: 4,
  },
  postCreator: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
});
