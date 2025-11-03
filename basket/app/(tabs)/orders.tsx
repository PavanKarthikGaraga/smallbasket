import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '../../src/theme';
import { Header } from '../../src/components/Header';

interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';
  total: number;
  items: number;
}

// Mock data - demo orders for showcase
const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: '#SB001234',
    date: '2024-11-03',
    status: 'delivered',
    total: 245.50,
    items: 8,
  },
  {
    id: '2',
    orderNumber: '#SB001235',
    date: '2024-11-01',
    status: 'out_for_delivery',
    total: 189.75,
    items: 6,
  },
  {
    id: '3',
    orderNumber: '#SB001236',
    date: '2024-10-28',
    status: 'cancelled',
    total: 156.25,
    items: 5,
  },
  {
    id: '4',
    orderNumber: '#SB001237',
    date: '2024-10-25',
    status: 'delivered',
    total: 312.80,
    items: 12,
  },
  {
    id: '5',
    orderNumber: '#SB001238',
    date: '2024-10-20',
    status: 'delivered',
    total: 98.45,
    items: 4,
  },
];

export default function OrdersScreen() {
  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'delivered':
        return colors.primaryGreen;
      case 'out_for_delivery':
        return '#FF9800';
      case 'preparing':
        return '#2196F3';
      case 'confirmed':
        return '#4CAF50';
      case 'cancelled':
        return colors.primaryRed;
      default:
        return '#666';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'out_for_delivery':
        return 'Out for Delivery';
      case 'preparing':
        return 'Preparing';
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  const renderOrderItem = ({ item }: { item: Order }) => (
    <TouchableOpacity style={styles.orderCard} activeOpacity={0.8}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderNumber}>{item.orderNumber}</Text>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(item.status) + '20' },
          ]}
        >
          <Text
            style={[styles.statusText, { color: getStatusColor(item.status) }]}
          >
            {getStatusText(item.status)}
          </Text>
        </View>
      </View>

      <View style={styles.orderDetails}>
        <View style={styles.detailRow}>
          <Ionicons name="calendar-outline" size={16} color="#666" />
          <Text style={styles.detailText}>
            {new Date(item.date).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Ionicons name="basket-outline" size={16} color="#666" />
          <Text style={styles.detailText}>{item.items} items</Text>
        </View>
      </View>

      <View style={styles.orderFooter}>
        <Text style={styles.totalAmount}>₹{item.total.toFixed(2)}</Text>
        <TouchableOpacity style={styles.reorderButton}>
          <Text style={styles.reorderText}>Reorder</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyOrders = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="receipt-outline" size={80} color="#DDD" />
      <Text style={styles.emptyTitle}>No orders yet</Text>
      <Text style={styles.emptySubtitle}>
        Your order history will appear here
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header title="My Orders" showBackButton={false} showCartButton />

      {mockOrders.length === 0 ? (
        renderEmptyOrders()
      ) : (
        <FlatList
          data={mockOrders}
          renderItem={renderOrderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutralLight,
  },
  listContainer: {
    padding: 16,
  },
  orderCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderNumber: {
    ...typography.bodyLarge,
    color: colors.darkText,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    ...typography.caption,
    fontWeight: '600',
    fontSize: 11,
  },
  orderDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    ...typography.bodyMedium,
    color: '#666',
    marginLeft: 8,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalAmount: {
    ...typography.h3,
    color: colors.primaryGreen,
    fontWeight: '700',
  },
  reorderButton: {
    backgroundColor: colors.neutralLight,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  reorderText: {
    ...typography.bodyMedium,
    color: colors.primaryGreen,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    ...typography.h2,
    color: colors.darkText,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    ...typography.bodyLarge,
    color: '#666',
    textAlign: 'center',
  },
});
