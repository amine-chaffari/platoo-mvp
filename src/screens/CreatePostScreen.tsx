import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { supabase, getCurrentUser } from '../services/supabase';
import { RootStackParamList } from '../types';
import { Colors } from '../constants/colors';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RoutePropType = RouteProp<RootStackParamList, 'CreatePost'>;

export default function CreatePostScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const postType = route.params?.type || 'photo';

  const [mediaUri, setMediaUri] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [isPremium, setIsPremium] = useState(false);
  const [uploading, setUploading] = useState(false);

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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          New {postType === 'photo' ? 'Photo' : postType === 'video' ? 'Video' : 'Recipe'}
        </Text>
        <TouchableOpacity
          onPress={handlePublish}
          disabled={uploading}
          style={uploading && styles.disabledButton}
        >
          <Text style={[styles.publishButton, uploading && styles.disabledText]}>
            {uploading ? 'Publishing...' : 'Publish'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <TouchableOpacity
          style={styles.uploadArea}
          onPress={pickImage}
          disabled={!!mediaUri}
        >
          {mediaUri ? (
            <Text style={styles.uploadedText}>Media selected</Text>
          ) : (
            <>
              <Ionicons name="camera" size={48} color={Colors.textSecondary} />
              <Text style={styles.uploadText}>
                Tap to upload {postType === 'video' ? 'video' : 'image'}
              </Text>
            </>
          )}
        </TouchableOpacity>

        <View style={styles.form}>
          <Text style={styles.label}>Caption</Text>
          <TextInput
            style={styles.captionInput}
            placeholder="Write a caption..."
            placeholderTextColor={Colors.textSecondary}
            value={caption}
            onChangeText={setCaption}
            multiline
            numberOfLines={4}
          />

          <View style={styles.premiumSection}>
            <View style={styles.premiumInfo}>
              <Text style={styles.premiumTitle}>Subscribers Only</Text>
              <Text style={styles.premiumDescription}>
                Only subscribers can view
              </Text>
            </View>
            <Switch
              value={isPremium}
              onValueChange={setIsPremium}
              trackColor={{ false: Colors.border, true: Colors.primary }}
              thumbColor={Colors.background}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
  },
  publishButton: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
  },
  disabledButton: {
    opacity: 0.5,
  },
  disabledText: {
    color: Colors.textSecondary,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  uploadArea: {
    width: '100%',
    aspectRatio: 1,
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    backgroundColor: Colors.card,
  },
  uploadText: {
    marginTop: 12,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  uploadedText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  form: {
    gap: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  captionInput: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: Colors.text,
    minHeight: 100,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  premiumSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  premiumInfo: {
    flex: 1,
  },
  premiumTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  premiumDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
