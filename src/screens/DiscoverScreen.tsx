import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { supabase } from '../services/supabase';
import { User, Post } from '../types';
import { RootStackParamList } from '../types';
import Header from '../components/Header';
import { useThemeColors } from '../hooks/useThemeColors';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function DiscoverScreen() {
  const navigation = useNavigation<NavigationProp>();
  const colors = useThemeColors();
  const isWeb = Platform.OS === 'web';
  const [trendingCreators, setTrendingCreators] = useState<User[]>([]);
  const [popularDishes, setPopularDishes] = useState<Post[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{ creators: User[]; posts: Post[] }>({
    creators: [],
    posts: [],
  });
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    loadTrendingCreators();
    loadPopularDishes();
  }, []);

  const loadTrendingCreators = async () => {
    try {
      // TEMPORARILY USING MOCK DATA FOR TESTING
      // const { data, error } = await supabase
      //   .from('users')
      //   .select('*')
      //   .eq('is_creator', true)
      //   .order('created_at', { ascending: false })
      //   .limit(10);

      // if (error) throw error;
      // setTrendingCreators(data || []);
      
      const mockCreators: User[] = [
        {
          id: '1',
          email: 'chef@example.com',
          username: 'chefmaria',
          full_name: 'Chef Maria',
          bio: 'Mediterranean cuisine specialist',
          is_creator: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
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
        {
          id: '3',
          email: 'sweet@example.com',
          username: 'sweettreats',
          full_name: 'Sweet Treats',
          bio: 'Desserts & Baking',
          is_creator: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ];
      setTrendingCreators(mockCreators);
    } catch (error) {
      console.error('Error loading creators:', error);
    }
  };

  const loadPopularDishes = async () => {
    try {
      // TEMPORARILY USING MOCK DATA FOR TESTING
      // const { data, error } = await supabase
      //   .from('posts')
      //   .select('*, creator:users(*)')
      //   .eq('is_premium', false)
      //   .order('likes_count', { ascending: false })
      //   .limit(10);

      // if (error) throw error;
      // setPopularDishes(data || []);
      
      const mockDishes: Post[] = [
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
        },
        {
          id: '2',
          creator_id: '2',
          media_url: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400',
          media_type: 'image',
          caption: 'Secret recipe for authentic street tacos! Full recipe and technique available for subscribers only',
          is_premium: true,
          likes_count: 567,
          comments_count: 45,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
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
        },
      ];
      setPopularDishes(mockDishes);
    } catch (error) {
      console.error('Error loading dishes:', error);
    }
  };

  const renderCreator = ({ item }: { item: User }) => {
    const screenStyles = createStyles(colors);
    return (
    <View style={screenStyles.creatorCard}>
      <Image
        source={{ uri: item.avatar_url || 'https://via.placeholder.com/80' }}
        style={screenStyles.creatorAvatar}
      />
      <Text style={screenStyles.creatorName} numberOfLines={1}>
        {item.full_name || item.username}
      </Text>
      <Text style={screenStyles.creatorCategory} numberOfLines={1}>
        {item.bio || 'Food Creator'}
      </Text>
      <Text style={screenStyles.creatorSubscribers}>
        {Math.floor(Math.random() * 10000) + 1000} subscribers
      </Text>
      <TouchableOpacity style={screenStyles.subscribeButton}>
        <Text style={screenStyles.subscribeButtonText}>Subscribe</Text>
      </TouchableOpacity>
    </View>
    );
  };

  const renderDish = (item: Post) => {
    const isPremium = item.is_premium;
    const isSubscribed = false; // In real app, check subscription status
    const screenStyles = createStyles(colors);

    const handleDishPress = () => {
      if (isPremium && !isSubscribed) {
        return;
      }
      navigation.navigate('PostDetail', { postId: item.id });
    };

    const handleSubscribe = () => {
      if (item.creator_id) {
        navigation.navigate('CreatorProfile', { userId: item.creator_id });
      }
    };

    return (
      <TouchableOpacity
        key={item.id}
        style={screenStyles.dishCard}
        onPress={handleDishPress}
        activeOpacity={0.8}
        disabled={isPremium && !isSubscribed}
      >
        <View style={screenStyles.dishImageContainer}>
          <Image
            source={{ uri: item.media_url || 'https://via.placeholder.com/150' }}
            style={[
              screenStyles.dishImage,
              isPremium && !isSubscribed && screenStyles.mediaBlurred,
            ]}
            blurRadius={isPremium && !isSubscribed ? 8 : 0}
          />
          {isPremium && !isSubscribed && (
            <View style={screenStyles.dishPremiumOverlay}>
              <BlurView intensity={30} style={screenStyles.dishBlurOverlay}>
                <TouchableOpacity
                  style={screenStyles.dishUnlockButton}
                  onPress={handleSubscribe}
                  activeOpacity={0.8}
                >
                  <Ionicons name="lock-closed" size={14} color={colors.background} />
                  <Text style={screenStyles.dishUnlockText}>Subscribe</Text>
                </TouchableOpacity>
              </BlurView>
            </View>
          )}
        </View>
        <Text style={screenStyles.dishName} numberOfLines={1}>
          {item.caption || 'Dish'}
        </Text>
      </TouchableOpacity>
    );
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults({ creators: [], posts: [] });
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    try {
      // TEMPORARILY USING MOCK DATA FOR TESTING
      // Search creators
      // const { data: creatorsData } = await supabase
      //   .from('users')
      //   .select('*')
      //   .or(`username.ilike.%${query}%,bio.ilike.%${query}%`)
      //   .eq('is_creator', true)
      //   .limit(10);

      // Search posts
      // const { data: postsData } = await supabase
      //   .from('posts')
      //   .select('*, creator:users(*)')
      //   .ilike('caption', `%${query}%`)
      //   .limit(10);
      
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
      
      setSearchResults({ creators: mockCreators, posts: mockPosts });
    } catch (error) {
      console.error('Error searching:', error);
    } finally {
      setIsSearching(false);
    }
  };

  const renderSearchCreator = ({ item }: { item: User }) => {
    const screenStyles = createStyles(colors);
    return (
    <TouchableOpacity
      style={screenStyles.searchResultItem}
      onPress={() => navigation.navigate('CreatorProfile', { userId: item.id })}
    >
      <View style={screenStyles.searchResultContent}>
        <Text style={screenStyles.searchResultTitle}>{item.username}</Text>
        <Text style={screenStyles.searchResultSubtitle}>{item.bio || 'Food creator'}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
    </TouchableOpacity>
    );
  };

  const renderSearchPost = ({ item }: { item: Post }) => {
    const screenStyles = createStyles(colors);
    return (
    <TouchableOpacity style={screenStyles.searchPostResult}>
      <Text style={screenStyles.searchPostCaption} numberOfLines={2}>
        {item.caption}
      </Text>
      <Text style={screenStyles.searchPostCreator}>by @{item.creator?.username}</Text>
    </TouchableOpacity>
    );
  };

  const screenStyles = createStyles(colors);

  return (
    <SafeAreaView style={screenStyles.container}>
      <Header title="Discover" />
      <View style={screenStyles.searchSection}>
        <View style={screenStyles.searchBarContainer}>
          <Ionicons name="search" size={20} color={colors.textSecondary} style={screenStyles.searchIcon} />
          {isWeb ? (
            <TextInput
              style={screenStyles.searchInput}
              placeholder="Search creators, dishes, restaurants"
              placeholderTextColor={colors.textSecondary}
              value={searchQuery}
              onChangeText={handleSearch}
            />
          ) : (
            <TouchableOpacity
              style={screenStyles.searchBar}
              onPress={() => navigation.navigate('Search')}
            >
              <Text style={screenStyles.searchPlaceholder}>Search creators, dishes, restaurants</Text>
            </TouchableOpacity>
          )}
          {isWeb && searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => handleSearch('')}
              style={screenStyles.clearButton}
            >
              <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {isWeb && searchQuery.length > 0 ? (
        <ScrollView contentContainerStyle={screenStyles.searchResultsContainer}>
          {searchResults.creators.length > 0 && (
            <>
              <Text style={screenStyles.searchSectionTitle}>Creators</Text>
              <FlatList
                data={searchResults.creators}
                renderItem={renderSearchCreator}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
              />
            </>
          )}
          {searchResults.posts.length > 0 && (
            <>
              <Text style={screenStyles.searchSectionTitle}>Posts</Text>
              <FlatList
                data={searchResults.posts}
                renderItem={renderSearchPost}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
              />
            </>
          )}
          {!isSearching && searchResults.creators.length === 0 && searchResults.posts.length === 0 && (
            <View style={screenStyles.noResults}>
              <Ionicons name="search-outline" size={48} color={colors.textSecondary} />
              <Text style={screenStyles.noResultsText}>No results found</Text>
              <Text style={screenStyles.noResultsSubtext}>Try searching for something else</Text>
            </View>
          )}
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={screenStyles.scrollContent}>
          <View style={screenStyles.sectionHeader}>
            <Ionicons name="trending-up" size={20} color={colors.text} />
            <Text style={screenStyles.sectionTitle}>Trending Creators</Text>
          </View>
          <FlatList
            data={trendingCreators}
            renderItem={renderCreator}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={screenStyles.creatorsList}
          />

          <View style={screenStyles.sectionHeader}>
            <Text style={screenStyles.sectionTitle}>Popular Dishes</Text>
          </View>
          <View style={screenStyles.dishesGrid}>
            {popularDishes.map((item) => (
              <View key={item.id} style={screenStyles.dishCardWrapper}>
                {renderDish(item)}
              </View>
            ))}
          </View>
        </ScrollView>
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
  inputBackground: string;
  primary: string;
}) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchSection: {
    padding: 16,
    paddingTop: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.card,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: 12, // rounded-xl
    padding: 12,
    paddingLeft: 48,
    gap: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchBarContainer: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: 16,
    top: 12,
    zIndex: 1,
  },
  searchInput: {
    flex: 1,
    backgroundColor: colors.inputBackground,
    borderRadius: 12,
    padding: 12,
    paddingLeft: 48,
    fontSize: 14,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  clearButton: {
    position: 'absolute',
    right: 12,
    top: 12,
    zIndex: 1,
  },
  searchPlaceholder: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  searchResultsContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  searchSectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
    marginTop: 8,
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchResultContent: {
    flex: 1,
  },
  searchResultTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  searchResultSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  searchPostResult: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  searchPostCaption: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 4,
  },
  searchPostCreator: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  noResults: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
  },
  creatorsList: {
    paddingHorizontal: 20,
    gap: 16,
  },
  creatorCard: {
    width: 160,
    alignItems: 'center',
    marginRight: 16,
    backgroundColor: colors.card,
    borderRadius: 16, // rounded-2xl
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  creatorAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
  },
  creatorName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  creatorCategory: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  creatorSubscribers: {
    fontSize: 11,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  subscribeButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8, // rounded-lg
    width: '100%',
    alignItems: 'center',
  },
  subscribeButtonText: {
    color: colors.background,
    fontSize: 12,
    fontWeight: '600',
  },
  scrollContent: {
    paddingBottom: 100, // Space for bottom nav
  },
  dishesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 16,
  },
  dishCardWrapper: {
    width: '47%',
  },
  dishCard: {
    width: '100%',
    marginBottom: 16,
  },
  dishImageContainer: {
    position: 'relative',
    width: '100%',
    aspectRatio: 1,
    marginBottom: 8,
  },
  dishImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12, // rounded-xl
  },
  mediaBlurred: {
    opacity: 0.85,
  },
  dishPremiumOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    borderRadius: 12,
    zIndex: 10,
  },
  dishBlurOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  dishUnlockButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  dishUnlockText: {
    color: colors.background,
    fontSize: 13,
    fontWeight: '600',
  },
  dishName: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text,
  },
});
