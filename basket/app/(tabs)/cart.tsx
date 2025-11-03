import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '../../src/theme';
import { Header } from '../../src/components/Header';
import { Button } from '../../src/components/Button';
import { useCartStore } from '../../src/store';

export default function CartScreen() {
  const { items, totalItems, totalAmount, updateQuantity, removeItem, addItem } = useCartStore();

  // Add demo items if cart is empty (for demo purposes)
  useEffect(() => {
    if (items.length === 0) {
      // Add some demo items
      addItem({
        id: '1',
        name: 'Fresh Tomatoes',
        price: 40,
        image: 'https://images.unsplash.com/photo-1546470427-e9e826abd807?w=400',
        unit: '500g',
        category: 'vegetables',
      });
      addItem({
        id: '6',
        name: 'Organic Bananas',
        price: 60,
        image: 'https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?w=400',
        unit: '1 kg',
        category: 'fruits',
      });
      addItem({
        id: '11',
        name: 'Fresh Milk',
        price: 25,
        image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400',
        unit: '500ml',
        category: 'dairy',
      });
    }
  }, [items.length, addItem]);

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(itemId);
    } else {
      updateQuantity(itemId, newQuantity);
    }
  };

  const renderCartItem = ({ item }: { item: any }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.itemUnit}>{item.unit}</Text>
        <Text style={styles.itemPrice}>₹{item.price}</Text>
      </View>
      <View style={styles.quantityControls}>
        <TouchableOpacity
          style={styles.quantityButton}
          onPress={() => handleQuantityChange(item.id, item.quantity - 1)}
        >
          <Ionicons name="remove" size={16} color={colors.white} />
        </TouchableOpacity>
        <Text style={styles.quantityText}>{item.quantity}</Text>
        <TouchableOpacity
          style={styles.quantityButton}
          onPress={() => handleQuantityChange(item.id, item.quantity + 1)}
        >
          <Ionicons name="add" size={16} color={colors.white} />
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => removeItem(item.id)}
      >
        <Ionicons name="trash-outline" size={20} color={colors.primaryRed} />
      </TouchableOpacity>
    </View>
  );

  const renderEmptyCart = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="basket-outline" size={80} color="#DDD" />
      <Text style={styles.emptyTitle}>Your cart is empty</Text>
      <Text style={styles.emptySubtitle}>
        Add some fresh groceries to get started
      </Text>
    </View>
  );

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title="Cart" showBackButton={false} showCartButton={false} />
        {renderEmptyCart()}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Cart" showBackButton={false} showCartButton={false} />

      <FlatList
        data={items}
        renderItem={renderCartItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.footer}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total ({totalItems} items)</Text>
          <Text style={styles.totalAmount}>₹{totalAmount.toFixed(2)}</Text>
        </View>
        <Button
          title="Proceed to Checkout"
          onPress={() => {
            // TODO: Navigate to checkout
          }}
          style={styles.checkoutButton}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  listContainer: {
    padding: 16,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 12,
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
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    ...typography.bodyMedium,
    color: colors.darkText,
    fontWeight: '600',
    marginBottom: 4,
  },
  itemUnit: {
    ...typography.caption,
    color: '#666',
    marginBottom: 4,
  },
  itemPrice: {
    ...typography.bodyLarge,
    color: colors.primaryGreen,
    fontWeight: '700',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutralLight,
    borderRadius: 8,
    marginRight: 8,
  },
  quantityButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryGreen,
    borderRadius: 6,
  },
  quantityText: {
    ...typography.bodyMedium,
    color: colors.darkText,
    fontWeight: '600',
    marginHorizontal: 16,
    minWidth: 20,
    textAlign: 'center',
  },
  removeButton: {
    padding: 4,
  },
  footer: {
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 24,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    ...typography.bodyLarge,
    color: colors.darkText,
    fontWeight: '600',
  },
  totalAmount: {
    ...typography.h3,
    color: colors.primaryGreen,
    fontWeight: '700',
  },
  checkoutButton: {
    marginTop: 8,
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
