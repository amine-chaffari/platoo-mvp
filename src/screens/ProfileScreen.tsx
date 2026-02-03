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
import { supabase, getCurrentUser } from '../services/supabase';
import { Post, User } from '../types';
import { RootStackParamList } from '../types';
import Header from '../components/Header';
import { useTheme } from '../contexts/ThemeContext';
import { useThemeColors } from '../hooks/useThemeColors';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function ProfileScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { isDark, toggleTheme } = useTheme();
  const colors = useThemeColors();
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      // TEMPORARILY USING MOCK DATA FOR TESTING
      // const currentUser = await getCurrentUser();
      // if (!currentUser) return;

      // const { data: userData, error: userError } = await supabase
      //   .from('users')
      //   .select('*')
      //   .eq('id', currentUser.id)
      //   .single();

      // if (userError) throw userError;
      // setUser(userData);

      // const { data: postsData, error: postsError } = await supabase
      //   .from('posts')
      //   .select('*')
      //   .eq('creator_id', currentUser.id)
      //   .order('created_at', { ascending: false });

      // if (postsError) throw postsError;
      // setPosts(postsData || []);
      
      // Mock data for testing
      const mockUser: User = {
        id: '1',
        email: 'chef@example.com',
        username: 'chefmaria',
        full_name: 'Chef Maria',
        bio: 'Mediterranean cuisine specialist • Cooking with love ❤️ • Sharing recipes & techniques',
        is_creator: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      setUser(mockUser);

      const mockPosts: Post[] = [
        {
          id: '1',
          creator_id: '1',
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
          creator_id: '1',
          media_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
          media_type: 'image',
          caption: 'Homemade pizza',
          is_premium: false,
          likes_count: 234,
          comments_count: 12,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        {
          id: '3',
          creator_id: '1',
          media_url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
          media_type: 'image',
          caption: 'Ramen bowl',
          is_premium: true,
          likes_count: 1200,
          comments_count: 89,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ];
      setPosts(mockPosts);
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderPost = ({ item }: { item: Post }) => (
    <TouchableOpacity style={styles.postItem}>
      <Image
        source={{ uri: item.media_url || 'https://via.placeholder.com/120' }}
        style={styles.postImage}
      />
    </TouchableOpacity>
  );

  const styles = createStyles(colors);

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title={user?.username || 'username'}
        rightComponent={
          <View style={styles.headerIcons}>
            <TouchableOpacity onPress={toggleTheme} activeOpacity={0.7}>
              <Ionicons
                name={isDark ? 'sunny' : 'moon-outline'}
                size={24}
                color={colors.text}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.settingsIcon} activeOpacity={0.7}>
              <Ionicons name="settings-outline" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>
        }
      />

      <View style={styles.profileSection}>
        <Image
          source={{ uri: user?.avatar_url || 'https://via.placeholder.com/80' }}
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
        <Text style={styles.name}>{user?.full_name || user?.username || 'User'}</Text>
        <Text style={styles.bio}>
          {user?.bio || 'No bio yet'}
        </Text>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity style={[styles.tab, styles.tabActive]}>
          <Ionicons name="grid" size={24} color={colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Ionicons name="bookmark-outline" size={24} color={colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Ionicons name="people-outline" size={24} color={colors.textSecondary} />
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

const createStyles = (colors: {
  background: string;
  text: string;
  textSecondary: string;
  card: string;
  border: string;
  muted: string;
  primary: string;
}) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 16,
  },
  settingsIcon: {
    marginLeft: 8,
  },
  profileSection: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 24,
    alignItems: 'center',
    backgroundColor: colors.card,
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
    color: colors.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  profileInfo: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 16,
    backgroundColor: colors.card,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  bio: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 12,
    lineHeight: 20,
  },
  editButton: {
    backgroundColor: colors.muted,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 12, // rounded-xl
    alignItems: 'center',
    marginTop: 4,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  tabs: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    flexDirection: 'row',
    gap: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: colors.primary,
  },
  postsGrid: {
    padding: 1,
  },
  postItem: {
    flex: 1,
    aspectRatio: 1,
    margin: 0.5,
  },
  postImage: {
    width: '100%',
    height: '100%',
  },
});
