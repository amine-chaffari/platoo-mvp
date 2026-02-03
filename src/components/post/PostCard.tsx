import React, { memo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Post } from '../../types';
import { RootStackParamList } from '../../types';
import { useThemeColors } from '../../hooks/useThemeColors';
import { Avatar } from '../ui/Avatar';
import { spacing, borderRadius, typography, shadows } from '../../theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface PostCardProps {
  post: Post;
  isSubscribed?: boolean;
}

export const PostCard = memo<PostCardProps>(({ post, isSubscribed = false }) => {
  const navigation = useNavigation<NavigationProp>();
  const colors = useThemeColors();
  const isPremium = post.is_premium;
  const [isLiked, setIsLiked] = React.useState(false);
  const [isSaved, setIsSaved] = React.useState(false);

  const handlePostPress = useCallback(() => {
    if (isPremium && !isSubscribed) {
      return;
    }
    navigation.navigate('PostDetail', { postId: post.id });
  }, [isPremium, isSubscribed, navigation, post.id]);

  const handleSubscribe = useCallback(() => {
    if (post.creator_id) {
      navigation.navigate('CreatorProfile', { userId: post.creator_id });
    }
  }, [navigation, post.creator_id]);

  const handleLike = useCallback(() => {
    setIsLiked((prev) => !prev);
  }, []);

  const handleSave = useCallback(() => {
    setIsSaved((prev) => !prev);
  }, []);

  const styles = createStyles(colors);

  return (
    <TouchableOpacity
      style={styles.postContainer}
      onPress={handlePostPress}
      activeOpacity={0.95}
      disabled={isPremium && !isSubscribed}
    >
      {/* Creator Header */}
      <View style={styles.postHeader}>
        <Avatar
          uri={post.creator?.avatar_url}
          size={40}
        />
        <View style={styles.userInfo}>
          <Text style={styles.username}>
            {post.creator?.full_name || post.creator?.username || 'Unknown'}
          </Text>
          <Text style={styles.handle}>@{post.creator?.username || 'unknown'}</Text>
        </View>
      </View>

      {/* Media */}
      <View style={styles.mediaContainer}>
        {post.media_type === 'image' ? (
          <Image
            source={{ uri: post.media_url }}
            style={[
              styles.media,
              isPremium && !isSubscribed && styles.mediaBlurred,
            ]}
            blurRadius={isPremium && !isSubscribed ? 8 : 0}
          />
        ) : (
          <View style={styles.videoPlaceholder}>
            <Ionicons name="play-circle" size={48} color={colors.primary} />
          </View>
        )}

        {isPremium && !isSubscribed && (
          <View style={styles.premiumOverlay}>
            <BlurView intensity={30} style={styles.blurOverlay}>
              <TouchableOpacity
                style={styles.unlockButton}
                onPress={handleSubscribe}
                activeOpacity={0.8}
              >
                <Ionicons name="lock-closed" size={18} color={colors.background} />
                <Text style={styles.unlockText}>Subscribe to unlock</Text>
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
            onPress={handleLike}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isLiked ? 'heart' : 'heart-outline'}
              size={24}
              color={isLiked ? colors.primary : colors.text}
            />
            <Text style={[styles.actionText, isLiked && styles.actionTextActive]}>
              {post.likes_count}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            activeOpacity={0.7}
            onPress={handlePostPress}
          >
            <Ionicons name="chatbubble-outline" size={24} color={colors.text} />
            <Text style={styles.actionText}>{post.comments_count}</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={handleSave} activeOpacity={0.7}>
          <Ionicons
            name={isSaved ? 'bookmark' : 'bookmark-outline'}
            size={24}
            color={isSaved ? colors.primary : colors.text}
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
    </TouchableOpacity>
  );
});

PostCard.displayName = 'PostCard';

const createStyles = (colors: ReturnType<typeof useThemeColors>) =>
  StyleSheet.create({
    postContainer: {
      backgroundColor: colors.card,
      borderRadius: borderRadius.lg,
      marginBottom: spacing.lg,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: colors.border,
      ...shadows.sm,
    },
    postHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
    },
    userInfo: {
      flex: 1,
      marginLeft: spacing.md,
    },
    username: {
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.semibold,
      color: colors.text,
    },
    handle: {
      fontSize: typography.sizes.xs,
      color: colors.textSecondary,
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
    mediaBlurred: {
      opacity: 0.85,
    },
    videoPlaceholder: {
      width: '100%',
      height: '100%',
      backgroundColor: colors.card,
      justifyContent: 'center',
      alignItems: 'center',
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
      backgroundColor: colors.primary,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.md,
      borderRadius: borderRadius.md,
      gap: spacing.sm,
      ...shadows.lg,
      minWidth: 200,
      justifyContent: 'center',
    },
    unlockText: {
      color: colors.background,
      fontSize: typography.sizes.sm,
      fontWeight: typography.weights.semibold,
    },
    postActions: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
    },
    actionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing['2xl'],
    },
    actionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    actionText: {
      fontSize: typography.sizes.sm,
      color: colors.text,
    },
    actionTextActive: {
      color: colors.primary,
    },
    captionContainer: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.lg,
    },
    caption: {
      fontSize: typography.sizes.sm,
      color: colors.text,
      lineHeight: typography.lineHeights.normal * typography.sizes.sm,
    },
    captionUsername: {
      fontWeight: typography.weights.semibold,
    },
  });
