import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { colors, typography } from '../../src/theme';
import { Header } from '../../src/components/Header';
import { Button } from '../../src/components/Button';
import { useCartStore } from '../../src/store';

const { width } = Dimensions.get('window');

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  mrp: number;
  unit: string;
  sizes?: Array<{
    size: string;
    price: number;
    mrp: number;
  }>;
  image: string;
  category: string;
  discount?: number;
  rating?: number;
  reviews?: number;
  deliveryTime?: string;
  description?: string;
  nutritionInfo?: string;
  shelfLife?: string;
  origin?: string;
}


export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { addItem, getItemQuantity, updateQuantity } = useCartStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);

  // Fallback product data
  const fallbackProduct: Product = {
    id: id as string,
    name: 'Organic Foxtail Millet/Thinai Rice - Unpolished',
    brand: 'bb Royal',
    price: 115,
    mrp: 239,
    unit: '1 kg',
    sizes: [
      { size: '500 g', price: 59, mrp: 121 },
      { size: '1 kg', price: 115, mrp: 239 },
      { size: '2 kg', price: 225, mrp: 469 }
    ],
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800',
    category: 'millets',
    discount: 52,
    rating: 4.0,
    reviews: 188,
    deliveryTime: '6 mins',
    description: 'BB Royal Millets. A Great Grain For Sensitive Individuals. Organic foxtail millet, rich in fiber and nutrients. Perfect for healthy meals.',
    nutritionInfo: 'Rich in fiber, protein, and essential minerals. Gluten-free and easy to digest.',
    shelfLife: '12 months when stored in cool, dry place',
    origin: 'Organic farms',
  };

  // API call
  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductById(id as string),
    retry: 1,
  });

  // Use fallback if API fails
  const displayProduct = product || fallbackProduct;

  if (isLoading && !product) {
    return (
      <SafeAreaView style={styles.container}>
        <Header showBackButton title="Product Details" />
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const quantity = getItemQuantity(displayProduct.id);
  const inCart = quantity > 0;

  const handleAddToCart = () => {
    addItem({
      id: displayProduct.id,
      name: displayProduct.name,
      price: displayProduct.price,
      image: displayProduct.image,
      unit: displayProduct.unit,
      category: displayProduct.category,
    });
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity <= 0) {
      // Remove from cart
      updateQuantity(displayProduct.id, 0);
    } else {
      if (!inCart) {
        handleAddToCart();
      } else {
        updateQuantity(displayProduct.id, newQuantity);
      }
    }
  };

  // Mock images array - in real app, this would come from product data
  const productImages = [displayProduct.image];

  return (
    <SafeAreaView style={styles.container}>
      <Header showBackButton title="Product Details" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {/* Product Images */}
        <View style={styles.imageSection}>
          <Image source={{ uri: productImages[selectedImage] }} style={styles.mainImage} />
          {displayProduct.discount && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{displayProduct.discount}% OFF</Text>
            </View>
          )}

          {/* Thumbnail images */}
          {productImages.length > 1 && (
            <View style={styles.thumbnailContainer}>
              {productImages.map((image, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSelectedImage(index)}
                  style={[
                    styles.thumbnail,
                    selectedImage === index && styles.selectedThumbnail,
                  ]}
                >
                  <Image source={{ uri: image }} style={styles.thumbnailImage} />
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Product Info */}
        <View style={styles.infoSection}>
          <View style={styles.header}>
            <View style={styles.brandContainer}>
              <Text style={styles.brandText}>{displayProduct.brand}</Text>
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={16} color={colors.primaryGreen} />
                <Text style={styles.ratingText}>{displayProduct.rating}</Text>
                <Text style={styles.reviewsText}>| {displayProduct.reviews}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.favoriteButton}>
              <Ionicons name="heart-outline" size={24} color={colors.darkText} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareButton}>
              <Ionicons name="share-outline" size={24} color={colors.darkText} />
            </TouchableOpacity>
          </View>

          <Text style={styles.productName}>{displayProduct.name}</Text>

          {displayProduct.deliveryTime && (
            <View style={styles.deliveryInfo}>
              <Ionicons name="flash" size={16} color={colors.primaryGreen} />
              <Text style={styles.deliveryText}>{displayProduct.deliveryTime}</Text>
            </View>
          )}

          <View style={styles.priceSection}>
            <Text style={styles.price}>
              ₹{displayProduct.sizes ? displayProduct.sizes[selectedSize].price : displayProduct.price}
            </Text>
            <Text style={styles.originalPrice}>
              ₹{displayProduct.sizes ? displayProduct.sizes[selectedSize].mrp : displayProduct.mrp}
            </Text>
            {displayProduct.discount && (
              <Text style={styles.discountText}>{displayProduct.discount}% OFF</Text>
            )}
          </View>
        </View>

        {/* Pack Sizes */}
        {displayProduct.sizes && (
          <View style={styles.sizesSection}>
            <Text style={styles.sectionTitle}>Pack sizes: {displayProduct.sizes[selectedSize].size}</Text>
            <View style={styles.sizesContainer}>
              {displayProduct.sizes.map((size, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.sizeOption,
                    selectedSize === index && styles.selectedSizeOption,
                    index === 1 && styles.soldOutSize // Mock sold out for 500g
                  ]}
                  onPress={() => setSelectedSize(index)}
                  disabled={index === 1} // Mock sold out
                >
                  <Text style={styles.sizeText}>{size.size}</Text>
                  <Text style={styles.sizePriceText}>
                    ₹{size.price} (₹{(size.price / parseFloat(size.size)).toFixed(2)}/g)
                  </Text>
                  <Text style={styles.sizeMrpText}>₹{size.mrp} {Math.round((1 - size.price / size.mrp) * 100)}% OFF</Text>
                  {index === 1 && <Text style={styles.soldOutText}>SOLD OUT</Text>}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Quantity Selector */}
        <View style={styles.quantitySection}>
          <Text style={styles.sectionTitle}>Quantity</Text>
          <View style={styles.quantityControls}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => handleQuantityChange(quantity - 1)}
            >
              <Ionicons name="remove" size={20} color={colors.white} />
            </TouchableOpacity>
            <Text style={styles.quantityText}>{quantity}</Text>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => handleQuantityChange(quantity + 1)}
            >
              <Ionicons name="add" size={20} color={colors.white} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Description */}
        {displayProduct.description && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{displayProduct.description}</Text>
          </View>
        )}

        {/* Additional Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Product Information</Text>

          {displayProduct.nutritionInfo && (
            <View style={styles.infoRow}>
              <Ionicons name="nutrition-outline" size={20} color={colors.primaryGreen} />
              <Text style={styles.infoText}>{displayProduct.nutritionInfo}</Text>
            </View>
          )}

          {displayProduct.shelfLife && (
            <View style={styles.infoRow}>
              <Ionicons name="time-outline" size={20} color={colors.primaryGreen} />
              <Text style={styles.infoText}>Shelf Life: {displayProduct.shelfLife}</Text>
            </View>
          )}

          {displayProduct.origin && (
            <View style={styles.infoRow}>
              <Ionicons name="location-outline" size={20} color={colors.primaryGreen} />
              <Text style={styles.infoText}>Origin: {displayProduct.origin}</Text>
            </View>
          )}
        </View>

        {/* More About The Product From Brand */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>More About The Product From Brand</Text>
          <View style={styles.brandInfo}>
            <Text style={styles.brandInfoTitle}>BB Royal Millets. A Great Grain For Sensitive Individuals.</Text>
            <View style={styles.brandImageContainer}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800' }} 
                style={styles.brandImage} 
              />
            </View>
            <TouchableOpacity style={styles.viewDetailsButton}>
              <Text style={styles.viewDetailsText}>View Details</Text>
              <Ionicons name="chevron-forward" size={16} color={colors.primaryGreen} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Reviews Section */}
        <View style={styles.section}>
          <View style={styles.reviewsHeader}>
            <Text style={styles.sectionTitle}>Ratings & Reviews</Text>
            <Text style={styles.reviewsSubtitle}>Verified purchases only</Text>
            <TouchableOpacity style={styles.seeAllButton}>
              <Ionicons name="chevron-forward" size={20} color={colors.primaryGreen} />
            </TouchableOpacity>
          </View>

          <View style={styles.ratingSummary}>
            <Text style={styles.ratingNumber}>{displayProduct.rating}</Text>
            <View style={styles.stars}>
              {Array.from({ length: 5 }).map((_, index) => (
                <Ionicons
                  key={index}
                  name={index < Math.floor(displayProduct.rating || 0) ? 'star' : 'star-outline'}
                  size={16}
                  color={colors.primaryGreen}
                />
              ))}
            </View>
            <Text style={styles.reviewsCount}>({displayProduct.reviews} ratings and 11 Reviews)</Text>
          </View>
        </View>

        {/* Similar Products */}
        <View style={styles.section}>
          <View style={styles.similarHeader}>
            <Text style={styles.sectionTitle}>You might also like</Text>
            <TouchableOpacity style={styles.seeAllButton}>
              <Ionicons name="chevron-forward" size={20} color={colors.primaryGreen} />
            </TouchableOpacity>
          </View>
          {/* Mock similar products - in real app, fetch by category */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.similarProductsContainer}>
              {/* Mock similar product cards */}
              {Array.from({ length: 3 }).map((_, index) => (
                <View key={index} style={styles.similarProductCard}>
                  <View style={styles.similarProductDiscount}>
                    <Text style={styles.similarDiscountText}>{40 + index * 6}% OFF</Text>
                  </View>
                  <Image 
                    source={{ uri: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400' }} 
                    style={styles.similarProductImage} 
                  />
                  <TouchableOpacity style={styles.addButton}>
                    <Ionicons name="add" size={16} color={colors.primaryGreen} />
                  </TouchableOpacity>
                  <Text style={styles.similarProductPrice}>₹{74 + index * 10}</Text>
                  <Text style={styles.similarProductBrand}>bb Royal</Text>
                  <Text style={styles.similarProductName} numberOfLines={2}>
                    Organic {index === 0 ? 'Little Millet' : index === 1 ? 'Barnyard Millet' : 'Kodo Millet'}
                  </Text>
                  <Text style={styles.similarProductUnit}>500 g</Text>
                  <View style={styles.similarProductRating}>
                    <Ionicons name="flash" size={12} color={colors.primaryGreen} />
                    <Text style={styles.similarDeliveryTime}>6 mins</Text>
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.priceInfo}>
          <Text style={styles.totalPrice}>
            ₹{(displayProduct.price * Math.max(quantity, 1)).toFixed(2)}
          </Text>
          {quantity > 1 && (
            <Text style={styles.unitPrice}>(₹{displayProduct.price}/{displayProduct.unit})</Text>
          )}
        </View>

        <Button
          title={inCart ? 'Update Cart' : 'Add to Cart'}
          onPress={inCart ? () => {} : handleAddToCart}
          style={styles.addToCartButton}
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
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    ...typography.bodyLarge,
    color: colors.darkText,
  },
  scrollContainer: {
    paddingBottom: 100, // Space for bottom bar
  },
  imageSection: {
    backgroundColor: colors.white,
  },
  mainImage: {
    width: width,
    height: width * 0.8,
    resizeMode: 'cover',
  },
  discountBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: colors.primaryRed,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  discountText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '600',
  },
  thumbnailContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
  },
  thumbnail: {
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  selectedThumbnail: {
    borderColor: colors.primaryGreen,
  },
  thumbnailImage: {
    width: 60,
    height: 60,
    resizeMode: 'cover',
  },
  infoSection: {
    padding: 16,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  brandContainer: {
    flex: 1,
  },
  brandText: {
    ...typography.bodyMedium,
    color: colors.primaryGreen,
    fontWeight: '600',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    ...typography.bodySmall,
    color: colors.darkText,
    fontWeight: '600',
    marginLeft: 4,
  },
  reviewsText: {
    ...typography.bodySmall,
    color: '#666',
    marginLeft: 4,
  },
  shareButton: {
    padding: 8,
    marginLeft: 8,
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  deliveryText: {
    ...typography.bodySmall,
    color: colors.primaryGreen,
    fontWeight: '600',
    marginLeft: 4,
  },
  discountText: {
    ...typography.caption,
    color: colors.primaryRed,
    fontWeight: '600',
    marginLeft: 8,
  },
  categoryBadge: {
    backgroundColor: colors.neutralLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    ...typography.caption,
    color: colors.darkText,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  favoriteButton: {
    padding: 8,
  },
  productName: {
    ...typography.h1,
    color: colors.darkText,
    fontWeight: '700',
    marginBottom: 4,
  },
  unit: {
    ...typography.bodyMedium,
    color: '#666',
    marginBottom: 12,
  },
  priceSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  price: {
    ...typography.h1,
    color: colors.primaryGreen,
    fontWeight: '700',
  },
  originalPrice: {
    ...typography.bodyLarge,
    color: '#666',
    textDecorationLine: 'line-through',
  },
  savings: {
    ...typography.caption,
    color: colors.primaryRed,
    fontWeight: '600',
  },
  quantitySection: {
    padding: 16,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.neutralLight,
    borderRadius: 12,
    padding: 8,
    marginTop: 8,
  },
  quantityButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryGreen,
    borderRadius: 8,
  },
  quantityText: {
    ...typography.bodyLarge,
    color: colors.darkText,
    fontWeight: '600',
    marginHorizontal: 24,
    minWidth: 30,
    textAlign: 'center',
  },
  section: {
    padding: 16,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.darkText,
    fontWeight: '600',
    marginBottom: 12,
  },
  description: {
    ...typography.bodyLarge,
    color: '#666',
    lineHeight: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 12,
  },
  infoText: {
    ...typography.bodyMedium,
    color: colors.darkText,
    flex: 1,
    lineHeight: 20,
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAllText: {
    ...typography.bodyMedium,
    color: colors.primaryGreen,
    fontWeight: '600',
  },
  ratingSummary: {
    alignItems: 'center',
  },
  ratingContainer: {
    alignItems: 'center',
  },
  ratingNumber: {
    ...typography.h1,
    color: colors.darkText,
    fontWeight: '700',
    marginBottom: 4,
  },
  stars: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  reviewsCount: {
    ...typography.caption,
    color: '#666',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 24,
  },
  priceInfo: {
    flex: 1,
  },
  totalPrice: {
    ...typography.h1,
    color: colors.primaryGreen,
    fontWeight: '700',
  },
  unitPrice: {
    ...typography.caption,
    color: '#666',
  },
  addToCartButton: {
    flex: 1,
    marginLeft: 16,
  },
  sizesSection: {
    padding: 16,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  sizesContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  sizeOption: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  selectedSizeOption: {
    borderColor: colors.primaryGreen,
    backgroundColor: colors.lightGreen + '20',
  },
  soldOutSize: {
    opacity: 0.5,
    borderColor: '#CCC',
  },
  sizeText: {
    ...typography.bodyMedium,
    color: colors.darkText,
    fontWeight: '600',
    marginBottom: 4,
  },
  sizePriceText: {
    ...typography.bodySmall,
    color: colors.darkText,
    fontWeight: '600',
    marginBottom: 2,
  },
  sizeMrpText: {
    ...typography.caption,
    color: '#666',
    textDecorationLine: 'line-through',
    marginBottom: 2,
  },
  soldOutText: {
    ...typography.caption,
    color: colors.primaryRed,
    fontWeight: '600',
  },
  brandInfo: {
    marginTop: 12,
  },
  brandInfoTitle: {
    ...typography.h3,
    color: colors.darkText,
    fontWeight: '600',
    marginBottom: 16,
  },
  brandImageContainer: {
    marginBottom: 16,
  },
  brandImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  viewDetailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  viewDetailsText: {
    ...typography.bodyMedium,
    color: colors.primaryGreen,
    fontWeight: '600',
    marginRight: 4,
  },
  reviewsSubtitle: {
    ...typography.bodySmall,
    color: '#666',
    marginBottom: 8,
  },
  seeAllButton: {
    position: 'absolute',
    right: 0,
    top: 0,
    padding: 8,
  },
  similarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  similarProductsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
  },
  similarProductCard: {
    width: 140,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    position: 'relative',
  },
  similarProductDiscount: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.discountGreen,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    zIndex: 1,
  },
  similarDiscountText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '600',
  },
  similarProductImage: {
    width: '100%',
    height: 80,
    borderRadius: 8,
    marginBottom: 8,
  },
  addButton: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.primaryGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  similarProductPrice: {
    ...typography.bodyMedium,
    color: colors.darkText,
    fontWeight: '700',
    marginBottom: 2,
  },
  similarProductBrand: {
    ...typography.caption,
    color: '#666',
    marginBottom: 2,
  },
  similarProductName: {
    ...typography.bodySmall,
    color: colors.darkText,
    fontWeight: '600',
    marginBottom: 2,
    height: 32,
  },
  similarProductUnit: {
    ...typography.caption,
    color: '#666',
    marginBottom: 4,
  },
  similarProductRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  similarDeliveryTime: {
    ...typography.caption,
    color: colors.primaryGreen,
    fontWeight: '600',
    marginLeft: 2,
  },
});
