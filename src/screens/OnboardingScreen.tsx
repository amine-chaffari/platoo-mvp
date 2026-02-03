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

export default function OnboardingScreen() {
  const navigation = useNavigation<NavigationProp>();
  const colors = useThemeColors();
  const screenStyles = createStyles(colors);

  return (
    <SafeAreaView style={screenStyles.container}>
      <View style={screenStyles.content}>
        <View style={screenStyles.logoContainer}>
          <View style={screenStyles.logo}>
            <Ionicons name="restaurant" size={48} color={colors.background} />
          </View>
          <Text style={screenStyles.appName}>Platoo</Text>
          <Text style={screenStyles.tagline}>Follow food you love</Text>
        </View>

        <TouchableOpacity
          style={screenStyles.continueButton}
          onPress={() => navigation.navigate('RoleSelection')}
          activeOpacity={0.8}
        >
          <Text style={screenStyles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors: {
  background: string;
  primary: string;
  textSecondary: string;
}) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 60,
  },
  logoContainer: {
    alignItems: 'center',
    maxWidth: 400,
    gap: 32,
  },
  logo: {
    width: 96,
    height: 96,
    borderRadius: 24, // rounded-3xl equivalent
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  appName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
  },
  tagline: {
    fontSize: 20,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  continueButton: {
    width: '100%',
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12, // rounded-xl equivalent
    alignItems: 'center',
    marginTop: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  continueButtonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: '600',
  },
});
