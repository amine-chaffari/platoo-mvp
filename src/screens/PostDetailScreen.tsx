import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { supabase } from '../services/supabase';
import { Post, User } from '../types';
import { RootStackParamList } from '../types';
import Header from '../components/Header';
import { useThemeColors } from '../hooks/useThemeColors';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RoutePropType = RouteProp<RootStackParamList, 'PostDetail'>;

interface Comment {
  id: string;
  post_id: string;
  user_id: string;
  content: string;
  created_at: string;
  user?: User;
}

export default function PostDetailScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const postId = route.params?.postId;
  const isWeb = Platform.OS === 'web';
  const colors = useThemeColors();

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPost();
    loadComments();
  }, [postId]);

  const loadPost = async () => {
    try {
      // TEMPORARILY USING MOCK DATA FOR TESTING
      // const { data, error } = await supabase
      //   .from('posts')
      //   .select('*, creator:users(*)')
      //   .eq('id', postId)
      //   .single();
      // if (error) throw error;
      // setPost(data);

      // Mock post data
      const mockPost: Post = {
        id: postId || '1',
        creator_id: '1',
        media_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800',
        media_type: 'image',
        caption: 'Delicious pasta with fresh ingredients! 🍝 This recipe has been passed down in my family for generations. The secret is in the sauce - slow-cooked for hours with the finest tomatoes.',
        is_premium: false,
        likes_count: 567,
        comments_count: 45,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        creator: {
          id: '1',
          email: 'chef@example.com',
          username: 'chefmaria',
          full_name: 'Chef Maria',
          bio: 'Mediterranean cuisine specialist',
          is_creator: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      };
      setPost(mockPost);
    } catch (error) {
      console.error('Error loading post:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadComments = async () => {
    try {
      // TEMPORARILY USING MOCK DATA FOR TESTING
      // const { data, error } = await supabase
      //   .from('comments')
      //   .select('*, user:users(*)')
      //   .eq('post_id', postId)
      //   .order('created_at', { ascending: false });
      // if (error) throw error;
      // setComments(data || []);

      // Mock comments
      const mockComments: Comment[] = [
        {
          id: '1',
          post_id: postId || '1',
          user_id: '2',
          content: 'This looks amazing! Can you share the recipe?',
          created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          user: {
            id: '2',
            email: 'user@example.com',
            username: 'foodlover',
            full_name: 'Food Lover',
            is_creator: false,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        },
        {
          id: '2',
          post_id: postId || '1',
          user_id: '3',
          content: 'I tried this recipe and it was incredible! Thank you for sharing!',
          created_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
          user: {
            id: '3',
            email: 'cook@example.com',
            username: 'homecook',
            full_name: 'Home Cook',
            is_creator: false,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        },
      ];
      setComments(mockComments);
    } catch (error) {
      console.error('Error loading comments:', error);
    }
  };

  const handlePostComment = async () => {
    if (!newComment.trim()) return;

    try {
      // TEMPORARILY USING MOCK DATA FOR TESTING
      // const { data: { user } } = await supabase.auth.getUser();
      // if (!user) return;

      // const { data, error } = await supabase
      //   .from('comments')
      //   .insert({
      //     post_id: postId,
      //     user_id: user.id,
      //     content: newComment,
      //   })
      //   .select('*, user:users(*)')
      //   .single();

      // if (error) throw error;
      // setComments([data, ...comments]);
      // setNewComment('');

      // Mock comment
      const mockComment: Comment = {
        id: Date.now().toString(),
        post_id: postId || '1',
        user_id: 'current-user',
        content: newComment,
        created_at: new Date().toISOString(),
        user: {
          id: 'current-user',
          email: 'me@example.com',
          username: 'me',
          full_name: 'Me',
          is_creator: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      };
      setComments([mockComment, ...comments]);
      setNewComment('');
    } catch (error) {
      console.error('Error posting comment:', error);
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const screenStyles = createStyles(colors);

  if (loading || !post) {
    return (
      <SafeAreaView style={screenStyles.container}>
        <View style={screenStyles.loadingContainer}>
          <Text style={screenStyles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const isPremium = post.is_premium;
  const isSubscribed = false; // In real app, check subscription status

  const handleSubscribe = () => {
    // Navigate to creator profile to subscribe
    if (post.creator_id) {
      navigation.navigate('CreatorProfile', { userId: post.creator_id });
    }
  };

  return (
    <SafeAreaView style={screenStyles.container}>
      <Header
        title="Post Details"
        rightComponent={
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="close" size={24} color={colors.text} />
          </TouchableOpacity>
        }
      />

      <ScrollView
        style={screenStyles.scrollView}
        contentContainerStyle={screenStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Media Section - Instagram style */}
        <View style={screenStyles.mediaSection}>
          {post.media_type === 'image' ? (
            <Image
              source={{ uri: post.media_url }}
              style={[
                screenStyles.media as any,
                isPremium && !isSubscribed && screenStyles.mediaBlurred,
              ]}
              blurRadius={isPremium && !isSubscribed ? 8 : 0}
            />
          ) : (
            <View style={screenStyles.videoContainer}>
              <View style={screenStyles.videoPlaceholder}>
                <Ionicons name="play-circle" size={64} color={colors.primary} />
              </View>
            </View>
          )}

          {isPremium && !isSubscribed && (
            <View style={screenStyles.premiumOverlay}>
              <BlurView intensity={30} style={screenStyles.blurOverlay}>
                <TouchableOpacity
                  style={screenStyles.unlockButton}
                  onPress={handleSubscribe}
                  activeOpacity={0.8}
                >
                  <Ionicons name="lock-closed" size={20} color={colors.background} />
                  <Text style={screenStyles.unlockText}>Subscribe to unlock</Text>
                </TouchableOpacity>
              </BlurView>
            </View>
          )}
        </View>

        {/* Post Info Section - Instagram style */}
        <View style={screenStyles.postInfoSection}>
          {/* Creator Header */}
          <TouchableOpacity
            style={screenStyles.creatorHeader}
            onPress={() => navigation.navigate('CreatorProfile', { userId: post.creator_id })}
          >
            <Image
              source={{ uri: post.creator?.avatar_url || 'https://via.placeholder.com/40' }}
              style={screenStyles.creatorAvatar as any}
            />
            <View style={screenStyles.creatorInfo}>
              <Text style={screenStyles.creatorName}>
                {post.creator?.full_name || post.creator?.username || 'Unknown'}
              </Text>
              <Text style={screenStyles.creatorHandle}>@{post.creator?.username || 'unknown'}</Text>
            </View>
            <TouchableOpacity style={screenStyles.followButton}>
              <Text style={screenStyles.followButtonText}>Follow</Text>
            </TouchableOpacity>
          </TouchableOpacity>

          {/* Caption */}
          <View style={screenStyles.captionSection}>
            <Text style={screenStyles.caption}>
              <Text style={screenStyles.captionUsername}>{post.creator?.username || 'unknown'}</Text>
              {' '}
              {post.caption}
            </Text>
            <Text style={screenStyles.postTime}>{formatTimeAgo(post.created_at)}</Text>
          </View>

          {/* Actions */}
          <View style={screenStyles.actionsSection}>
            <View style={screenStyles.actionRow}>
              <TouchableOpacity
                style={screenStyles.actionButton}
                onPress={() => setIsLiked(!isLiked)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={isLiked ? 'heart' : 'heart-outline'}
                  size={28}
                  color={isLiked ? colors.primary : colors.text}
                />
                <Text style={[screenStyles.actionCount, isLiked && screenStyles.actionCountActive]}>
                  {post.likes_count}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={screenStyles.actionButton} activeOpacity={0.7}>
                <Ionicons name="chatbubble-outline" size={28} color={colors.text} />
                <Text style={screenStyles.actionCount}>{post.comments_count}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={screenStyles.actionButton} activeOpacity={0.7}>
                <Ionicons name="share-outline" size={28} color={colors.text} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              onPress={() => setIsSaved(!isSaved)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={isSaved ? 'bookmark' : 'bookmark-outline'}
                size={28}
                color={isSaved ? colors.primary : colors.text}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Comments Section - YouTube style */}
        <View style={screenStyles.commentsSection}>
          <View style={screenStyles.commentsHeader}>
            <Text style={screenStyles.commentsTitle}>
              {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
            </Text>
            <TouchableOpacity>
              <Ionicons name="filter-outline" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Comment Input */}
          <View style={screenStyles.commentInputContainer}>
            <Image
              source={{ uri: 'https://via.placeholder.com/32' }}
              style={screenStyles.commentAvatar as any}
            />
            <View style={screenStyles.commentInputWrapper}>
              <TextInput
                style={screenStyles.commentInput}
                placeholder="Add a comment..."
                placeholderTextColor={colors.textSecondary}
                value={newComment}
                onChangeText={setNewComment}
                multiline
              />
              {newComment.length > 0 && (
                <TouchableOpacity onPress={handlePostComment} style={screenStyles.postButton}>
                  <Text style={screenStyles.postButtonText}>Post</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Comments List */}
          {comments.length > 0 ? (
            <View style={screenStyles.commentsList}>
              {comments.map((comment) => (
                <View key={comment.id} style={screenStyles.commentItem}>
                  <Image
                    source={{ uri: comment.user?.avatar_url || 'https://via.placeholder.com/32' }}
                    style={screenStyles.commentAvatar as any}
                  />
                  <View style={screenStyles.commentContent}>
                    <View style={screenStyles.commentHeader}>
                      <Text style={screenStyles.commentAuthor}>
                        {comment.user?.full_name || comment.user?.username || 'Unknown'}
                      </Text>
                      <Text style={screenStyles.commentTime}>{formatTimeAgo(comment.created_at)}</Text>
                    </View>
                    <Text style={screenStyles.commentText}>{comment.content}</Text>
                    <View style={screenStyles.commentActions}>
                      <TouchableOpacity style={screenStyles.commentActionButton}>
                        <Ionicons name="heart-outline" size={16} color={colors.textSecondary} />
                        <Text style={screenStyles.commentActionText}>Like</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={screenStyles.commentActionButton}>
                        <Text style={screenStyles.commentActionText}>Reply</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          ) : (
            <View style={screenStyles.noComments}>
              <Ionicons name="chatbubble-outline" size={48} color={colors.textSecondary} />
              <Text style={screenStyles.noCommentsText}>No comments yet</Text>
              <Text style={screenStyles.noCommentsSubtext}>Be the first to comment!</Text>
            </View>
          )}
        </View>
      </ScrollView>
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
}) => {
  const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
    ...Platform.select({
      web: {
        maxWidth: 800,
        alignSelf: 'center',
        width: '100%',
      },
    }),
  },
  mediaSection: {
    width: '100%',
    position: 'relative',
    ...Platform.select({
      web: {
        maxHeight: '70vh' as any,
        overflow: 'hidden' as any,
        backgroundColor: colors.card,
      },
    }),
  },
  media: {
    width: '100%',
    aspectRatio: 1,
    ...Platform.select({
      web: {
        objectFit: 'contain' as any,
        maxHeight: '70vh' as any,
        width: '100%',
      },
    }),
  } as any,
  videoContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: colors.card,
  },
  videoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.card,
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
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unlockButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    minWidth: 220,
    justifyContent: 'center',
  },
  unlockText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: '600',
  },
  mediaBlurred: {
    opacity: 0.85,
  },
  postInfoSection: {
    padding: 16,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  creatorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  creatorAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  creatorInfo: {
    flex: 1,
  },
  creatorName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  creatorHandle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  followButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: colors.primary,
  },
  followButtonText: {
    color: colors.background,
    fontSize: 14,
    fontWeight: '600',
  },
  captionSection: {
    marginBottom: 16,
  },
  caption: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 22,
    marginBottom: 8,
  },
  captionUsername: {
    fontWeight: '600',
  },
  postTime: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  actionsSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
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
  actionCount: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  actionCountActive: {
    color: colors.primary,
  },
  commentsSection: {
    backgroundColor: colors.card,
    padding: 16,
  },
  commentsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  commentsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  commentInputContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    gap: 12,
  },
  commentInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.inputBackground,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  commentInput: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    maxHeight: 100,
    paddingRight: 8,
  },
  postButton: {
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  postButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  commentsList: {
    gap: 16,
  },
  commentItem: {
    flexDirection: 'row',
    gap: 12,
  },
  commentAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  } as any,
  commentContent: {
    flex: 1,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  commentAuthor: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  commentTime: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  commentText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
    marginBottom: 8,
  },
  commentActions: {
    flexDirection: 'row',
    gap: 16,
  },
  commentActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  commentActionText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  noComments: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  noCommentsText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginTop: 16,
    marginBottom: 4,
  },
  noCommentsSubtext: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  });
  return styles;
};
