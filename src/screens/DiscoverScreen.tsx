import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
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

export default function DiscoverScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [trendingCreators, setTrendingCreators] = useState<User[]>([]);
  const [popularDishes, setPopularDishes] = useState<Post[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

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
          caption: 'Street Tacos',
          is_premium: false,
          likes_count: 980,
          comments_count: 67,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ];
      setPopularDishes(mockDishes);
    } catch (error) {
      console.error('Error loading dishes:', error);
    }
  };

  const renderCreator = ({ item }: { item: User }) => (
    <View style={styles.creatorCard}>
      <Image
        source={{ uri: item.avatar_url || 'https://via.placeholder.com/80' }}
        style={styles.creatorAvatar}
      />
      <Text style={styles.creatorName} numberOfLines={1}>
        {item.full_name || item.username}
      </Text>
      <Text style={styles.creatorCategory} numberOfLines={1}>
        {item.bio || 'Food Creator'}
      </Text>
      <Text style={styles.creatorSubscribers}>
        {Math.floor(Math.random() * 10000) + 1000} subscribers
      </Text>
      <TouchableOpacity style={styles.subscribeButton}>
        <Text style={styles.subscribeButtonText}>Subscribe</Text>
      </TouchableOpacity>
    </View>
  );

  const renderDish = (item: Post) => (
    <TouchableOpacity key={item.id} style={styles.dishCard}>
      <Image
        source={{ uri: item.media_url || 'https://via.placeholder.com/150' }}
        style={styles.dishImage}
      />
      <Text style={styles.dishName} numberOfLines={1}>
        {item.caption || 'Dish'}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Discover</Text>
        <View style={styles.searchBarContainer}>
          <Ionicons name="search" size={20} color={Colors.textSecondary} style={styles.searchIcon} />
          <TouchableOpacity
            style={styles.searchBar}
            onPress={() => navigation.navigate('Search')}
          >
            <Text style={styles.searchPlaceholder}>Search creators, dishes, restaurants</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.sectionHeader}>
          <Ionicons name="trending-up" size={20} color={Colors.text} />
          <Text style={styles.sectionTitle}>Trending Creators</Text>
        </View>
        <FlatList
          data={trendingCreators}
          renderItem={renderCreator}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.creatorsList}
        />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Dishes</Text>
        </View>
        <View style={styles.dishesGrid}>
          {popularDishes.map((item) => (
            <View key={item.id} style={styles.dishCardWrapper}>
              {renderDish(item)}
            </View>
          ))}
        </View>
      </ScrollView>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.inputBackground,
    borderRadius: 12, // rounded-xl
    padding: 12,
    paddingLeft: 48,
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchBarContainer: {
    position: 'relative',
  },
  searchIcon: {
    position: 'absolute',
    left: 16,
    top: 12,
    zIndex: 1,
  },
  searchPlaceholder: {
    fontSize: 14,
    color: Colors.textSecondary,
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
    color: Colors.text,
  },
  creatorsList: {
    paddingHorizontal: 20,
    gap: 16,
  },
  creatorCard: {
    width: 160,
    alignItems: 'center',
    marginRight: 16,
    backgroundColor: Colors.card,
    borderRadius: 16, // rounded-2xl
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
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
    color: Colors.text,
    marginBottom: 4,
  },
  creatorCategory: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  creatorSubscribers: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  subscribeButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8, // rounded-lg
    width: '100%',
    alignItems: 'center',
  },
  subscribeButtonText: {
    color: Colors.background,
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
  dishImage: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12, // rounded-xl
    marginBottom: 8,
  },
  dishName: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text,
  },
});
