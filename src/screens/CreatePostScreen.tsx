import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Switch,
  Alert,
  Platform,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { supabase, getCurrentUser } from '../services/supabase';
import { RootStackParamList } from '../types';
import WebFileInput from '../components/WebFileInput';
import { useThemeColors } from '../hooks/useThemeColors';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RoutePropType = RouteProp<RootStackParamList, 'CreatePost'>;

export default function CreatePostScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const postType = route.params?.type || 'photo';
  const colors = useThemeColors();
  const isWeb = Platform.OS === 'web';
  const [isDragging, setIsDragging] = useState(false);
  const fileInputTriggerRef = useRef<(() => void) | null>(null);

  const [mediaUri, setMediaUri] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [isPremium, setIsPremium] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Mobile: Use ImagePicker
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: postType === 'video' ? ImagePicker.MediaTypeOptions.Videos : ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setMediaUri(result.assets[0].uri);
    }
  };

  // Web: Handle file input
  const handleFileSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setMediaUri(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: any) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: any) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handlePublish = async () => {
    if (!mediaUri) {
      Alert.alert('Error', 'Please select an image or video');
      return;
    }

    setUploading(true);
    try {
      // TEMPORARILY SKIPPING AUTH CHECK FOR TESTING
      // const user = await getCurrentUser();
      // if (!user) {
      //   Alert.alert('Error', 'You must be logged in');
      //   return;
      // }
      const user = { id: 'mock-user-id' };

      // Upload media to Supabase Storage
      const fileExt = mediaUri.split('.').pop();
      const fileName = `${user.id}-${Date.now()}.${fileExt}`;
      const filePath = `${postType}s/${fileName}`;

      // Create form data for upload
      const formData = new FormData();
      formData.append('file', {
        uri: mediaUri,
        type: postType === 'video' ? 'video/mp4' : 'image/jpeg',
        name: fileName,
      } as any);

      // TEMPORARILY SKIPPING UPLOAD FOR TESTING
      // Upload to Supabase Storage
      // const { data: uploadData, error: uploadError } = await supabase.storage
      //   .from('media')
      //   .upload(filePath, formData as any, {
      //     contentType: postType === 'video' ? 'video/mp4' : 'image/jpeg',
      //   });

      // if (uploadError) {
      //   console.warn('Upload error, using local URI:', uploadError);
      // }

      // const publicUrl = uploadData?.path
      //   ? supabase.storage.from('media').getPublicUrl(uploadData.path).data.publicUrl
      //   : mediaUri;

      // Create post in database
      // const { error: postError } = await supabase
      //   .from('posts')
      //   .insert({
      //     creator_id: user.id,
      //     media_url: publicUrl,
      //     media_type: postType === 'video' ? 'video' : 'image',
      //     caption,
      //     is_premium: isPremium,
      //     likes_count: 0,
      //     comments_count: 0,
      // });

      // if (postError) throw postError;
      
      console.log('Mock post creation:', { caption, isPremium, postType });

      Alert.alert('Success', 'Post published!');
      navigation.goBack();
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to publish post');
    } finally {
      setUploading(false);
    }
  };

  const screenStyles = createStyles(colors);

  return (
    <SafeAreaView style={screenStyles.container}>
      <View style={screenStyles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={screenStyles.headerTitle}>
          New {postType === 'photo' ? 'Photo' : postType === 'video' ? 'Video' : 'Recipe'}
        </Text>
        <TouchableOpacity
          onPress={handlePublish}
          disabled={uploading}
          style={uploading && screenStyles.disabledButton}
        >
          <Text style={[screenStyles.publishButton, uploading && screenStyles.disabledText]}>
            {uploading ? 'Publishing...' : 'Publish'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={screenStyles.content}>
        {/* Web: File input with drag-and-drop */}
        {isWeb ? (
          <View
            style={[
              screenStyles.uploadArea,
              isDragging && screenStyles.uploadAreaDragging,
              mediaUri && screenStyles.uploadAreaFilled,
            ]}
            {...(Platform.OS === 'web' ? {
              // @ts-ignore - Web-only drag handlers
              onDragOver: handleDragOver,
              onDragLeave: handleDragLeave,
              onDrop: handleDrop,
            } : {})}
          >
            <WebFileInput
              accept={postType === 'video' ? 'video/*' : 'image/*'}
              onFileSelect={handleFileSelect}
              triggerRef={fileInputTriggerRef}
            >
              {mediaUri ? (
                <View style={screenStyles.previewContainer}>
                  {postType === 'video' ? (
                    // @ts-ignore - Web-only HTML element
                    <video
                      src={mediaUri}
                      style={screenStyles.previewMedia}
                      controls
                    />
                  ) : (
                    <Image source={{ uri: mediaUri }} style={screenStyles.previewMedia} />
                  )}
                  <TouchableOpacity
                    style={screenStyles.removeButton}
                    onPress={() => setMediaUri(null)}
                  >
                    <Ionicons name="close-circle" size={24} color={colors.error} />
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={screenStyles.uploadContent}>
                  <Ionicons name="cloud-upload-outline" size={64} color={isDragging ? colors.primary : colors.textSecondary} />
                  <Text style={[screenStyles.uploadText, isDragging && screenStyles.uploadTextActive]}>
                    {isDragging ? 'Drop file here' : 'Drag & drop or click to upload'}
                  </Text>
                  <Text style={screenStyles.uploadHint}>
                    {postType === 'video' ? 'MP4, MOV, AVI up to 100MB' : 'JPG, PNG, GIF up to 10MB'}
                  </Text>
                </View>
              )}
            </WebFileInput>
          </View>
        ) : (
          /* Mobile: Use TouchableOpacity with ImagePicker */
          <TouchableOpacity
            style={screenStyles.uploadArea}
            onPress={pickImage}
            disabled={!!mediaUri}
          >
            {mediaUri ? (
              <View style={screenStyles.previewContainer}>
                <Image source={{ uri: mediaUri }} style={screenStyles.previewMedia} />
                <TouchableOpacity
                  style={screenStyles.removeButton}
                  onPress={() => setMediaUri(null)}
                >
                  <Ionicons name="close-circle" size={24} color={colors.error} />
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <Ionicons name="camera" size={48} color={colors.textSecondary} />
                <Text style={screenStyles.uploadText}>
                  Tap to upload {postType === 'video' ? 'video' : 'image'}
                </Text>
              </>
            )}
          </TouchableOpacity>
        )}

        <View style={screenStyles.form}>
          <Text style={screenStyles.label}>Caption</Text>
          <TextInput
            style={screenStyles.captionInput}
            placeholder="Write a caption..."
            placeholderTextColor={colors.textSecondary}
            value={caption}
            onChangeText={setCaption}
            multiline
            numberOfLines={4}
          />

          <View style={screenStyles.premiumSection}>
            <View style={screenStyles.premiumInfo}>
              <Text style={screenStyles.premiumTitle}>Subscribers Only</Text>
              <Text style={screenStyles.premiumDescription}>
                Only subscribers can view
              </Text>
            </View>
            <Switch
              value={isPremium}
              onValueChange={setIsPremium}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.background}
            />
          </View>
        </View>
      </View>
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
  error: string;
}) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  publishButton: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  disabledButton: {
    opacity: 0.5,
  },
  disabledText: {
    color: colors.textSecondary,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  uploadArea: {
    width: '100%',
    aspectRatio: 1,
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    backgroundColor: colors.card,
    position: 'relative',
  },
  uploadAreaDragging: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}0A`,
  },
  uploadAreaFilled: {
    borderStyle: 'solid',
    borderColor: colors.border,
  },
  uploadContent: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  uploadText: {
    marginTop: 16,
    fontSize: 16,
    color: colors.textSecondary,
    fontWeight: '500',
    textAlign: 'center',
  },
  uploadTextActive: {
    color: colors.primary,
  },
  uploadHint: {
    marginTop: 8,
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  previewContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
  },
  previewMedia: {
    width: '100%',
    height: '100%',
    objectFit: 'cover' as any,
  },
  removeButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: colors.background,
    borderRadius: 20,
    padding: 4,
  },
  form: {
    gap: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  captionInput: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: colors.text,
    minHeight: 100,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: colors.border,
  },
  premiumSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  premiumInfo: {
    flex: 1,
  },
  premiumTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  premiumDescription: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});
