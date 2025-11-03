import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet } from 'react-native';
import { colors } from '../../src/theme';

interface TabBarIconProps {
  readonly name: React.ComponentProps<typeof Ionicons>['name'];
  readonly color: string;
}

const TabBarIcon: React.FC<TabBarIconProps> = ({ name, color }) => {
  return <Ionicons size={24} style={styles.tabBarIcon} name={name} color={color} />;
};

const createTabBarIcon = (iconName: React.ComponentProps<typeof Ionicons>['name']) =>
  ({ color }: { color: string }) => <TabBarIcon name={iconName} color={color} />;

const HomeIcon = createTabBarIcon('home-outline');
const CartIcon = createTabBarIcon('basket-outline');
const OrdersIcon = createTabBarIcon('receipt-outline');
const ProfileIcon = createTabBarIcon('person-outline');

export default function TabLayout() {
  return (
    // Temporarily disabled AuthGuard for demo
    // <AuthGuard requireAuth={true}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.primaryGreen,
          tabBarInactiveTintColor: '#666',
          tabBarStyle: {
            backgroundColor: colors.white,
            borderTopColor: '#F0F0F0',
            borderTopWidth: 1,
            paddingBottom: 5,
            paddingTop: 5,
            height: 60,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '500',
          },
          headerShown: false,
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: HomeIcon,
            headerShown: false,
          }}
        />
        <Tabs.Screen
          name="cart"
          options={{
            title: 'Cart',
            tabBarIcon: CartIcon,
          }}
        />
        <Tabs.Screen
          name="orders"
          options={{
            title: 'Orders',
            tabBarIcon: OrdersIcon,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ProfileIcon,
          }}
        />
      </Tabs>
    // </AuthGuard>
  );
}

const styles = StyleSheet.create({
  tabBarIcon: {
    marginBottom: -3,
  },
});
