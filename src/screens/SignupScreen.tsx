import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { signUp } from '../services/supabase';
import { RootStackParamList } from '../types';
import { useThemeColors } from '../hooks/useThemeColors';
import { Input, Button, Text } from '../components/ui';
import { spacing } from '../theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RoutePropType = RouteProp<RootStackParamList, 'Signup'>;

export default function SignupScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const colors = useThemeColors();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);

  const role = route.params?.role || 'user';
  const screenStyles = useMemo(() => createStyles(colors), [colors]);

  const handleSignup = useCallback(async () => {
    if (!email || !password || !username) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    const result = await signUp(email, password, username);
    setLoading(false);

    if (result?.error) {
      Alert.alert('Error', (result.error as any)?.message || 'An error occurred');
    } else {
      Alert.alert('Success', 'Account created! Please check your email to verify your account.');
    }
  }, [email, password, username]);

  return (
    <SafeAreaView style={screenStyles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={screenStyles.keyboardView}
      >
        <View style={screenStyles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={screenStyles.content}>
          <Text size="4xl" weight="bold" style={screenStyles.title}>
            Create account
          </Text>
          <Text size="base" color="secondary" style={screenStyles.subtitle}>
            {role === 'creator' ? 'Start sharing your food content' : 'Join the food community'}
          </Text>

          <View style={screenStyles.form}>
            <Input
              label="Username"
              placeholder="Choose a username"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoComplete="username"
            />

            <Input
              label="Email"
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />

            <Input
              label="Password"
              placeholder="Create a password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
            />

            <Button
              title={loading ? 'Creating account...' : 'Sign up'}
              onPress={handleSignup}
              disabled={loading}
              loading={loading}
              fullWidth
              style={screenStyles.button}
            />

            <Button
              title="Already have an account? Log in"
              onPress={() => navigation.navigate('Login')}
              variant="ghost"
              fullWidth
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const createStyles = (colors: ReturnType<typeof useThemeColors>) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    keyboardView: {
      flex: 1,
    },
    header: {
      padding: spacing.xl,
    },
    content: {
      flex: 1,
      padding: spacing.xl,
      justifyContent: 'center',
    },
    title: {
      marginBottom: spacing.sm,
    },
    subtitle: {
      marginBottom: spacing['4xl'],
    },
    form: {
      gap: spacing['2xl'],
    },
    button: {
      marginTop: spacing.sm,
    },
  });
