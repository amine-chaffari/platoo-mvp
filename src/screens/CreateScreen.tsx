import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../types';
import { useThemeColors } from '../hooks/useThemeColors';
import Header from '../components/Header';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function CreateScreen() {
  const navigation = useNavigation<NavigationProp>();
  const colors = useThemeColors();
  const [modalVisible, setModalVisible] = useState(false);
  const isWeb = Platform.OS === 'web';

  React.useEffect(() => {
    // On mobile, open modal when screen is focused
    // On web, show options directly
    if (!isWeb) {
      const unsubscribe = navigation.addListener('focus', () => {
        setModalVisible(true);
      });
      return unsubscribe;
    }
  }, [navigation, isWeb]);

  const handleCreateOption = (type: 'photo' | 'video' | 'recipe') => {
    if (!isWeb) {
      setModalVisible(false);
    }
    navigation.navigate('CreatePost', { type });
  };

  const screenStyles = createStyles(colors);

  // Web layout - show options directly on page
  if (isWeb) {
    return (
      <SafeAreaView style={screenStyles.container}>
        <Header title="Create New Post" />
        <View style={screenStyles.webContainer}>
          <View style={screenStyles.webHeader}>
            <Text style={screenStyles.webSubtitle}>Choose what you'd like to share</Text>
          </View>

          <View style={screenStyles.webOptionsContainer}>
            <TouchableOpacity
              style={screenStyles.webOption}
              onPress={() => handleCreateOption('photo')}
            >
              <View style={[screenStyles.webOptionIcon, { backgroundColor: `${colors.primary}1A` }]}>
                <Ionicons name="camera" size={32} color={colors.primary} />
              </View>
              <Text style={screenStyles.webOptionTitle}>Photo Post</Text>
              <Text style={screenStyles.webOptionDescription}>Share a food photo</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={screenStyles.webOption}
              onPress={() => handleCreateOption('video')}
            >
              <View style={[screenStyles.webOptionIcon, { backgroundColor: `${colors.primary}1A` }]}>
                <Ionicons name="videocam" size={32} color={colors.primary} />
              </View>
              <Text style={screenStyles.webOptionTitle}>Video Post</Text>
              <Text style={screenStyles.webOptionDescription}>Share a cooking video</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={screenStyles.webOption}
              onPress={() => handleCreateOption('recipe')}
            >
              <View style={[screenStyles.webOptionIcon, { backgroundColor: `${colors.accent}1A` }]}>
                <Ionicons name="book" size={32} color={colors.accent} />
              </View>
              <Text style={screenStyles.webOptionTitle}>Recipe</Text>
              <Text style={screenStyles.webOptionDescription}>Share a full recipe</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // Mobile layout - use modal
  return (
    <SafeAreaView style={screenStyles.container}>
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={screenStyles.modalOverlay}>
          <View style={screenStyles.modalContent}>
            <View style={screenStyles.modalHeader}>
              <Text style={screenStyles.modalTitle}>Create New</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <View style={screenStyles.optionsContainer}>
              <TouchableOpacity
                style={screenStyles.option}
                onPress={() => handleCreateOption('photo')}
              >
                <View style={[screenStyles.optionIcon, { backgroundColor: `${colors.primary}1A` }]}>
                  <Ionicons name="camera" size={28} color={colors.primary} />
                </View>
                <View style={screenStyles.optionTextContainer}>
                  <Text style={screenStyles.optionTitle}>Photo Post</Text>
                  <Text style={screenStyles.optionDescription}>Share a food photo</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={screenStyles.option}
                onPress={() => handleCreateOption('video')}
              >
                <View style={[screenStyles.optionIcon, { backgroundColor: `${colors.primary}1A` }]}>
                  <Ionicons name="videocam" size={28} color={colors.primary} />
                </View>
                <View style={screenStyles.optionTextContainer}>
                  <Text style={screenStyles.optionTitle}>Video Post</Text>
                  <Text style={screenStyles.optionDescription}>Share a cooking video</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={screenStyles.option}
                onPress={() => handleCreateOption('recipe')}
              >
                <View style={[screenStyles.optionIcon, { backgroundColor: `${colors.accent}1A` }]}>
                  <Ionicons name="book" size={28} color={colors.accent} />
                </View>
                <View style={screenStyles.optionTextContainer}>
                  <Text style={screenStyles.optionTitle}>Recipe</Text>
                  <Text style={screenStyles.optionDescription}>Share a full recipe</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const createStyles = (colors: {
  background: string;
  card: string;
  border: string;
  text: string;
  textSecondary: string;
  primary: string;
  accent: string;
}) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  // Web styles
  webContainer: {
    flex: 1,
    padding: 40,
    maxWidth: 1200,
    alignSelf: 'center',
    width: '100%',
  },
  webHeader: {
    marginBottom: 40,
    textAlign: 'center',
  },
  webSubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  webOptionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 24,
    justifyContent: 'center',
  },
  webOption: {
    width: 280,
    padding: 32,
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    ...Platform.select({
      web: {
        cursor: 'pointer',
        transition: 'all 0.2s',
        ':hover': {
          borderColor: colors.primary,
          transform: 'translateY(-4px)',
        },
      },
    }),
  },
  webOptionIcon: {
    width: 80,
    height: 80,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  webOptionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  webOptionDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  // Mobile styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 24, // rounded-t-3xl
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
  },
  optionsContainer: {
    gap: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
    backgroundColor: colors.card,
    borderRadius: 16, // rounded-2xl
    borderWidth: 2,
    borderColor: colors.border,
  },
  optionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16, // rounded-2xl
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});
