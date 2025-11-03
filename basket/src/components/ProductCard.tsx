import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, typography } from '../theme';
import { Button } from './Button';
import { useCartStore } from '../store';

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2; // Two cards per row with padding

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  mrp: number;
  image: string;
  unit: string;
  category: string;
  discount?: number;
  rating?: number;
  reviews?: number;
  deliveryTime?: string;
}

interface ProductCardProps {
  product: Product;
  onPress?: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
  const router = useRouter();
  const { addItem, getItemQuantity, isInCart } = useCartStore();

  const handleCardPress = () => {
    if (onPress) {
      onPress();
    } else {
      router.push(`/product/${product.id}`);
    }
  };

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      unit: product.unit,
      category: product.category,
    });
  };

  const quantity = getItemQuantity(product.id);
  const inCart = isInCart(product.id);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handleCardPress}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.image }} style={styles.image} />
        {product.discount && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{product.discount}% OFF</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.brand}>{product.brand}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.unit}>{product.unit}</Text>

        {/* Delivery Time and Rating */}
        <View style={styles.infoRow}>
          {product.deliveryTime && (
            <View style={styles.deliveryInfo}>
              <Text style={styles.deliveryIcon}>⚡</Text>
              <Text style={styles.deliveryTime}>{product.deliveryTime}</Text>
            </View>
          )}
          {product.rating && (
            <View style={styles.ratingInfo}>
              <Text style={styles.star}>⭐</Text>
              <Text style={styles.rating}>{product.rating}</Text>
            </View>
          )}
        </View>

        <View style={styles.priceContainer}>
          <Text style={styles.price}>₹{product.price}</Text>
          {product.mrp && product.mrp > product.price && (
            <Text style={styles.originalPrice}>₹{product.mrp}</Text>
          )}
        </View>

        <View style={styles.buttonContainer}>
          {inCart && quantity > 0 ? (
            <View style={styles.quantityControls}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => {
                  // TODO: Implement decrease quantity
                }}
              >
                <Text style={styles.quantityButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={handleAddToCart}
              >
                <Text style={styles.quantityButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <Button
              title="Add"
              onPress={handleAddToCart}
              size="small"
              style={styles.addButton}
            />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: cardWidth,
    backgroundColor: colors.white,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    position: 'relative',
    height: 120,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.primaryRed,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  discountText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '600',
  },
  content: {
    padding: 12,
  },
  brand: {
    ...typography.caption,
    color: '#666',
    marginBottom: 4,
    fontWeight: '500',
  },
  name: {
    ...typography.bodyMedium,
    color: colors.darkText,
    fontWeight: '600',
    marginBottom: 4,
    height: 40,
  },
  unit: {
    ...typography.caption,
    color: '#666',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 12,
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deliveryIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  deliveryTime: {
    ...typography.caption,
    color: colors.primaryGreen,
    fontWeight: '600',
  },
  ratingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    fontSize: 12,
    marginRight: 2,
  },
  rating: {
    ...typography.caption,
    color: colors.darkText,
    fontWeight: '600',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  price: {
    ...typography.bodyLarge,
    color: colors.darkText,
    fontWeight: '700',
  },
  originalPrice: {
    ...typography.bodySmall,
    color: '#666',
    textDecorationLine: 'line-through',
    marginLeft: 8,
  },
  buttonContainer: {
    marginTop: 8,
  },
  addButton: {
    height: 32,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.neutralLight,
    borderRadius: 8,
    height: 32,
  },
  quantityButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryGreen,
    borderRadius: 6,
  },
  quantityButtonText: {
    ...typography.bodyMedium,
    color: colors.white,
    fontWeight: '600',
  },
  quantityText: {
    ...typography.bodyMedium,
    color: colors.darkText,
    fontWeight: '600',
    marginHorizontal: 16,
    minWidth: 20,
    textAlign: 'center',
  },
});
