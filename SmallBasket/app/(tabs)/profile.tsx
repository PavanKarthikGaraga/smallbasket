import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Colors } from '../../constants/Colors';
import useAuthStore from '../../store/authStore';
import { useLogout } from '../../services/authApi';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const { user } = useAuthStore();
  const logoutMutation = useLogout();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            logoutMutation.logout();
            router.replace('/auth/login');
          },
        },
      ]
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background.primary, padding: 20 }}>
      <View style={{ alignItems: 'center', marginTop: 50, marginBottom: 30 }}>
        <View
          style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: Colors.primary.green,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 16,
          }}
        >
          <Text style={{ fontSize: 32, color: 'white', fontWeight: 'bold' }}>
            {user?.email?.charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text style={{ fontSize: 20, fontWeight: 'bold', color: Colors.text.primary }}>
          {user?.email}
        </Text>
        <Text style={{ fontSize: 14, color: Colors.text.muted, marginTop: 4 }}>
          Role: {user?.role}
        </Text>
      </View>

      <View style={{ flex: 1 }}>
        <TouchableOpacity
          style={{
            backgroundColor: Colors.accent.red,
            padding: 16,
            borderRadius: 8,
            alignItems: 'center',
            marginTop: 'auto',
          }}
          onPress={handleLogout}
        >
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>
            Logout
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
