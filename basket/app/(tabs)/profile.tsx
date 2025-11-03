import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors, typography } from '../../src/theme';
import { Header } from '../../src/components/Header';
import { Button } from '../../src/components/Button';
import { useAuthStore } from '../../src/store';

interface ProfileOption {
  id: string;
  title: string;
  icon: string;
  onPress: () => void;
}

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  // Demo user data for showcase
  const demoUser = {
    id: 'demo-user',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+91 98765 43210',
  };

  // Use demo user if no authenticated user
  const displayUser = user || demoUser;

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  const profileOptions: ProfileOption[] = [
    {
      id: 'personal',
      title: 'Personal Information',
      icon: 'person-outline',
      onPress: () => {
        // TODO: Navigate to personal info screen
      },
    },
    {
      id: 'addresses',
      title: 'My Addresses',
      icon: 'location-outline',
      onPress: () => {
        // TODO: Navigate to addresses screen
      },
    },
    {
      id: 'favorites',
      title: 'Favorite Products',
      icon: 'heart-outline',
      onPress: () => {
        // TODO: Navigate to favorites screen
      },
    },
    {
      id: 'notifications',
      title: 'Notifications',
      icon: 'notifications-outline',
      onPress: () => {
        // TODO: Navigate to notifications screen
      },
    },
    {
      id: 'help',
      title: 'Help & Support',
      icon: 'help-circle-outline',
      onPress: () => {
        // TODO: Navigate to help screen
      },
    },
    {
      id: 'about',
      title: 'About SmallBasket',
      icon: 'information-circle-outline',
      onPress: () => {
        // TODO: Navigate to about screen
      },
    },
  ];

  const renderProfileOption = (option: ProfileOption) => (
    <TouchableOpacity
      key={option.id}
      style={styles.optionCard}
      onPress={option.onPress}
      activeOpacity={0.8}
    >
      <View style={styles.optionContent}>
        <View style={styles.optionLeft}>
          <View style={styles.iconContainer}>
            <Ionicons name={option.icon as any} size={20} color={colors.primaryGreen} />
          </View>
          <Text style={styles.optionTitle}>{option.title}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#CCC" />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Profile" showBackButton={false} showCartButton />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* User Info Section */}
        <View style={styles.userSection}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person-circle-outline" size={60} color={colors.primaryGreen} />
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{displayUser.name}</Text>
            <Text style={styles.userEmail}>{displayUser.email}</Text>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsSection}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>₹2,450</Text>
            <Text style={styles.statLabel}>Spent</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>4.8</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>

        {/* Profile Options */}
        <View style={styles.optionsSection}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
          {profileOptions.map(renderProfileOption)}
        </View>

        {/* Logout Button */}
        <View style={styles.logoutSection}>
          <Button
            title="Logout"
            onPress={handleLogout}
            variant="outline"
            style={styles.logoutButton}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutralLight,
  },
  scrollContainer: {
    paddingBottom: 24,
  },
  userSection: {
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarContainer: {
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    ...typography.h3,
    color: colors.darkText,
    fontWeight: '600',
    marginBottom: 4,
  },
  userEmail: {
    ...typography.bodyMedium,
    color: '#666',
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
    paddingVertical: 16,
    marginHorizontal: 4,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    ...typography.h2,
    color: colors.primaryGreen,
    fontWeight: '700',
    marginBottom: 4,
  },
  statLabel: {
    ...typography.caption,
    color: '#666',
    fontWeight: '500',
  },
  optionsSection: {
    marginHorizontal: 16,
    marginTop: 24,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.darkText,
    fontWeight: '600',
    marginBottom: 16,
  },
  optionCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.neutralLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  optionTitle: {
    ...typography.bodyLarge,
    color: colors.darkText,
    fontWeight: '500',
  },
  logoutSection: {
    marginHorizontal: 16,
    marginTop: 32,
  },
  logoutButton: {
    borderColor: colors.primaryRed,
  },
});
