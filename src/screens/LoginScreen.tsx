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
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { signIn } from '../services/supabase';
import { RootStackParamList } from '../types';
import { useThemeColors } from '../hooks/useThemeColors';
import { Input, Button, Text } from '../components/ui';
import { spacing, typography } from '../theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function LoginScreen() {
  const navigation = useNavigation<NavigationProp>();
  const colors = useThemeColors();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const screenStyles = useMemo(() => createStyles(colors), [colors]);

  const handleLogin = useCallback(async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    const result = await signIn(email, password);
    setLoading(false);

    if (result?.error) {
      Alert.alert('Error', (result.error as any)?.message || 'An error occurred');
    }
    // Navigation will happen automatically via AppNavigator when auth state changes
  }, [email, password]);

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
            Welcome back
          </Text>
          <Text size="base" color="secondary" style={screenStyles.subtitle}>
            Sign in to continue
          </Text>

          <View style={screenStyles.form}>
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
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
            />

            <Button
              title={loading ? 'Signing in...' : 'Sign in'}
              onPress={handleLogin}
              disabled={loading}
              loading={loading}
              fullWidth
              style={screenStyles.button}
            />

            <Button
              title="Don't have an account? Sign up"
              onPress={() => navigation.navigate('Signup', {})}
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
