import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Link, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useLogin } from '../../services/authApi';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Colors } from '../../constants/Colors';
import useAuthStore from '../../store/authStore';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const loginMutation = useLogin();

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    try {
      await loginMutation.mutateAsync({ email: email.trim(), password });
      router.replace('/home');
    } catch (error: any) {
      Alert.alert(
        'Login Failed',
        error?.response?.data?.error || 'An error occurred during login'
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          padding: 20,
          backgroundColor: Colors.background.primary,
        }}
      >
        <StatusBar style="dark" />

        <View style={{ alignItems: 'center', marginBottom: 40 }}>
          <Text
            style={{
              fontSize: 32,
              fontWeight: 'bold',
              color: Colors.primary.green,
              marginBottom: 8,
            }}
          >
            SmallBasket
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: Colors.text.muted,
              textAlign: 'center',
            }}
          >
            Welcome back! Please sign in to continue
          </Text>
        </View>

        <View>
          <Input
            label="Email"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            error={errors.email}
          />

          <Input
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete="password"
            error={errors.password}
          />

          <Button
            title="Sign In"
            onPress={handleLogin}
            loading={loginMutation.isPending}
            style={{ marginTop: 24, marginBottom: 16 }}
          />

          <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: Colors.text.muted }}>
              Don't have an account?{' '}
            </Text>
            <Link href="/auth/register" asChild>
              <TouchableOpacity>
                <Text
                  style={{
                    color: Colors.primary.green,
                    fontWeight: '600',
                  }}
                >
                  Sign Up
                </Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>

        <View style={{ marginTop: 40, paddingHorizontal: 20 }}>
          <Text
            style={{
              fontSize: 12,
              color: Colors.text.muted,
              textAlign: 'center',
              lineHeight: 18,
            }}
          >
            This is a development demo app.{'\n'}
            Use the following credentials to test:{'\n'}
            user@smallbasket.com / user123{'\n'}
            delivery@smallbasket.com / delivery123{'\n'}
            admin@smallbasket.com / admin123
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
