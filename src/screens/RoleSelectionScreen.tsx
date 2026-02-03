import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../types';
import { useThemeColors } from '../hooks/useThemeColors';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function RoleSelectionScreen() {
  const navigation = useNavigation<NavigationProp>();
  const colors = useThemeColors();
  const screenStyles = createStyles(colors);

  return (
    <SafeAreaView style={screenStyles.container}>
      <View style={screenStyles.content}>
        <Text style={screenStyles.title}>What brings you here?</Text>
        <Text style={screenStyles.subtitle}>Choose how you'd like to use Platoo</Text>

        <View style={screenStyles.optionsContainer}>
          <TouchableOpacity
            style={screenStyles.optionCard}
            onPress={() => navigation.navigate('Signup', { role: 'user' })}
          >
            <View style={[screenStyles.iconContainer, { backgroundColor: `${colors.primary}1A` }]}>
              <Ionicons name="people" size={32} color={colors.primary} />
            </View>
            <Text style={screenStyles.optionTitle}>I'm here to explore food</Text>
            <Text style={screenStyles.optionDescription}>
              Discover creators, recipes, and food content
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={screenStyles.optionCard}
            onPress={() => navigation.navigate('Signup', { role: 'creator' })}
          >
            <View style={[screenStyles.iconContainer, { backgroundColor: `${colors.accent}1A` }]}>
              <Ionicons name="restaurant" size={32} color={colors.accent} />
            </View>
            <Text style={screenStyles.optionTitle}>I'm a food creator</Text>
            <Text style={screenStyles.optionDescription}>
              Share recipes, build your audience, and monetize
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={screenStyles.loginLink}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={screenStyles.loginLinkText}>Already have an account? Log in</Text>
        </TouchableOpacity>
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
  primary: string;
  accent: string;
}) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 40,
  },
  optionsContainer: {
    gap: 16,
    marginBottom: 40,
  },
  optionCard: {
    backgroundColor: colors.card,
    borderRadius: 16, // rounded-2xl equivalent
    padding: 32,
    borderWidth: 2,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16, // rounded-2xl equivalent
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  optionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
    textAlign: 'center',
  },
  optionDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    textAlign: 'center',
  },
  loginLink: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  loginLinkText: {
    fontSize: 14,
    color: colors.primary,
  },
});
