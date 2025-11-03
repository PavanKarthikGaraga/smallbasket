import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { colors, typography } from '../../src/theme';
import { ProductCard } from '../../src/components/ProductCard';
import { ProductCardSkeleton } from '../../src/components/Skeleton';
import { CategoryPill } from '../../src/components/CategoryPill';
import { FilterModal } from '../../src/components/FilterModal';
import { useCartStore } from '../../src/store';
import { getProducts, getCategories, Product, CategoriesResponse } from '../../src/api/products';
import { testConnection } from '../../src/api/axios';

const { width } = Dimensions.get('window');

interface Category {
  id: string;
  name: string;
  image: string;
  icon: string;
}

interface CarouselItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  backgroundColor: string;
}

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const router = useRouter();
  const { totalItems } = useCartStore();
  const carouselRef = useRef<FlatList>(null);

  // Test backend connection on component mount
  React.useEffect(() => {
    testConnection();
  }, []);

  // Carousel data
  const carouselData: CarouselItem[] = [
    {
      id: '1',
      title: 'Organic Shop',
      subtitle: 'Fresh & Healthy Products',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800',
      backgroundColor: colors.primaryGreen,
    },
    {
      id: '2',
      title: 'Fresh Delivery',
      subtitle: 'In 10 minutes',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
      backgroundColor: colors.orange,
    },
    {
      id: '3',
      title: 'Best Prices',
      subtitle: 'Save up to 50%',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
      backgroundColor: colors.discountGreen,
    },
  ];

  // Categories data - map API categories to display format
  const getCategoriesWithDisplay = (apiCategories: string[]): Category[] => {
    const categoryMap: Record<string, Category> = {
      millets: { id: 'millets', name: 'Millets', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400', icon: '🌾' },
      fruits: { id: 'fruits', name: 'Fruits', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400', icon: '🍎' },
      vegetables: { id: 'vegetables', name: 'Vegetables', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400', icon: '🥕' },
      dairy: { id: 'dairy', name: 'Dairy', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400', icon: '🥛' },
      dals: { id: 'dals', name: 'Dals & Pulses', image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400', icon: '🌾' },
      flours: { id: 'flours', name: 'Flours', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400', icon: '🌾' },
      groceries: { id: 'groceries', name: 'Groceries', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400', icon: '🛒' },
      beverages: { id: 'beverages', name: 'Beverages', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400', icon: '🥤' },
      snacks: { id: 'snacks', name: 'Snacks', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400', icon: '🍿' },
      meat: { id: 'meat', name: 'Meat & Fish', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400', icon: '🍖' },
    };

    return apiCategories.map(cat => categoryMap[cat]).filter(Boolean) as Category[];
  };

  const displayCategories = getCategoriesWithDisplay(categories || []);

  // Fallback data for development
  const fallbackCategories = ['millets', 'fruits', 'vegetables', 'dairy', 'dals', 'flours', 'groceries', 'beverages', 'snacks', 'meat'];
  const fallbackProducts: Product[] = [
    {
      id: '1',
      name: 'Organic Foxtail Millet/Thinai Rice - Unpolished',
      brand: 'bb Royal',
      price: 115,
      mrp: 239,
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
      unit: '1 kg',
      category: 'millets',
      discount: 52,
      rating: 4.0,
      reviews: 188,
      deliveryTime: '6 mins',
    },
    {
      id: '2',
      name: 'Organic Little Millet/Samai Rice - Unpolished',
      brand: 'bb Royal',
      price: 74,
      mrp: 136,
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
      unit: '500 g',
      category: 'millets',
      discount: 46,
      rating: 4.0,
      reviews: 95,
      deliveryTime: '6 mins',
    },
    {
      id: '3',
      name: 'Fresh Spinach',
      price: 25,
      image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400',
      unit: '200g',
      category: 'vegetables',
    },
    {
      id: '4',
      name: 'Organic Bananas',
      price: 60,
      image: 'https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?w=400',
      unit: '1 kg',
      category: 'fruits',
      discount: 10,
    },
  ];

  // API queries
  const { data: productsData, isLoading: productsLoading, error: productsError } = useQuery({
    queryKey: ['products', selectedCategory],
    queryFn: () => getProducts({
      category: selectedCategory === 'all' ? undefined : selectedCategory,
      limit: 20
    }),
    retry: (failureCount, error) => {
      // Don't retry on network errors, just use fallback data
      if (error?.message?.includes('Network Error')) return false;
      return failureCount < 2;
    },
    enabled: true,
  });

  const { data: categoriesData, error: categoriesError } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
    retry: (failureCount, error) => {
      // Don't retry on network errors, just use fallback data
      if (error?.message?.includes('Network Error')) return false;
      return failureCount < 2;
    },
    enabled: true,
  });

  // Use fallback data if API fails
  const products = productsData?.products || fallbackProducts;
  const categories = categoriesData || fallbackCategories;

  // Debug logs (remove in production)
  if (__DEV__) {
    console.log('🔄 API Status - Categories:', !!categoriesData ? '✅ Connected' : '❌ Using fallback');
    console.log('🔄 API Status - Products:', !!productsData ? '✅ Connected' : '❌ Using fallback');
    console.log('📦 Total products:', products.length);
    console.log('📂 Available categories:', categories);

    // Show product counts by category
    const categoryCounts = categories.reduce((acc, cat) => {
      acc[cat] = products.filter(p => p.category === cat).length;
      return acc;
    }, {} as Record<string, number>);

    console.log('📊 Products by category:', categoryCounts);

    if (categoriesError) console.log('📡 Categories Error:', categoriesError.message);
    if (productsError) console.log('📡 Products Error:', productsError.message);
  }

  const renderCarouselItem = ({ item }: { item: CarouselItem }) => (
    <View style={[styles.carouselItem, { backgroundColor: item.backgroundColor }]}>
      <View style={styles.carouselContent}>
        <Text style={styles.carouselTitle}>{item.title}</Text>
        <Text style={styles.carouselSubtitle}>{item.subtitle}</Text>
      </View>
      <Image source={{ uri: item.image }} style={styles.carouselImage} />
    </View>
  );

  const renderCategory = ({ item }: { item: Category }) => (
    <TouchableOpacity
      style={styles.categoryCard}
      onPress={() => setSelectedCategory(item.id)}
    >
      <Image source={{ uri: item.image }} style={styles.categoryImage} />
      <Text style={styles.categoryName}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderProductSection = (title: string, products: Product[], categoryId: string) => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Text style={styles.sectionSubtitle}>Unleash the goodness of organic millets</Text>
        <TouchableOpacity 
          style={styles.seeAllButton}
          onPress={() => router.push(`/category/${categoryId}`)}
        >
          <Ionicons name="arrow-forward" size={20} color={colors.primaryGreen} />
        </TouchableOpacity>
      </View>
      <FlatList
        data={products}
        renderItem={({ item }) => <ProductCard product={item} />}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
      />
    </View>
  );


  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.darkText} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Organic Shop</Text>
        <TouchableOpacity onPress={() => router.push('/search')}>
          <Ionicons name="search" size={24} color={colors.darkText} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {/* Carousel */}
        <FlatList
          ref={carouselRef}
          data={carouselData}
          renderItem={renderCarouselItem}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.carousel}
        />

        {/* Filter & Sort Button */}
        <View style={styles.filterSection}>
          <TouchableOpacity 
            style={styles.filterButton}
            onPress={() => setFilterModalVisible(true)}
          >
            <Ionicons name="options-outline" size={20} color={colors.darkText} />
            <Text style={styles.filterButtonText}>Filter & Sort</Text>
          </TouchableOpacity>
        </View>

        {/* Shop by Category */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <View style={styles.categoriesGrid}>
            {displayCategories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={styles.categoryCard}
                onPress={() => setSelectedCategory(category.id)}
              >
                <Image source={{ uri: category.image }} style={styles.categoryImage} />
                <Text style={styles.categoryName}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Dynamic Product Sections Based on Available Data */}
        {products.filter(p => p.category === 'millets').length > 0 && renderProductSection(
          'Millets for Healthier Meals',
          products.filter(p => p.category === 'millets'),
          'millets'
        )}

        {products.filter(p => p.category === 'flours').length > 0 && renderProductSection(
          'Start Your Day Right',
          products.filter(p => p.category === 'flours'),
          'flours'
        )}

        {products.filter(p => p.category === 'dals').length > 0 && renderProductSection(
          'Unpolished Organic Dals',
          products.filter(p => p.category === 'dals'),
          'dals'
        )}

        {/* Show available categories with products */}
        {(() => {
          const otherProducts = products.filter(p => !['millets', 'flours', 'dals'].includes(p.category));
          console.log('🛒 Other products count:', otherProducts.length);
          console.log('🛒 Other products:', otherProducts.slice(0, 3).map(p => ({ name: p.name, category: p.category })));

          return otherProducts.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>More Products ({otherProducts.length})</Text>
              <FlatList
                data={otherProducts.slice(0, 6)}
                renderItem={({ item, index }) => {
                  console.log(`🎴 Rendering product ${index + 1}:`, item.name);
                  return <ProductCard product={item} />;
                }}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalList}
                ListEmptyComponent={() => (
                  <View style={{ padding: 20 }}>
                    <Text style={{ color: 'red' }}>No products to display</Text>
                  </View>
                )}
              />
            </View>
          );
        })()}
      </ScrollView>

      {/* Bottom Cart Popup */}
      {totalItems > 0 && (
        <TouchableOpacity 
          style={styles.cartPopup}
          onPress={() => router.push('/(tabs)/cart')}
        >
          <View style={styles.cartContent}>
            <Ionicons name="basket" size={20} color={colors.white} />
            <Text style={styles.cartText}>
              {totalItems} product{totalItems > 1 ? 's' : ''}
            </Text>
          </View>
          <Text style={styles.viewBasketText}>View Basket</Text>
        </TouchableOpacity>
      )}

      {/* Filter Modal */}
      <FilterModal
        visible={filterModalVisible}
        onClose={() => setFilterModalVisible(false)}
        onApply={(filters) => {
          console.log('Applied filters:', filters);
          // Handle filter application
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    ...typography.h3,
    color: colors.darkText,
    fontWeight: '600',
  },
  scrollContainer: {
    paddingBottom: 100,
  },
  carousel: {
    height: 200,
    marginBottom: 20,
  },
  filterSection: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    backgroundColor: colors.white,
  },
  filterButtonText: {
    ...typography.bodyMedium,
    color: colors.darkText,
    fontWeight: '600',
    marginLeft: 8,
  },
  carouselItem: {
    width: width,
    height: 200,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  carouselContent: {
    flex: 1,
  },
  carouselTitle: {
    ...typography.h1,
    color: colors.white,
    fontWeight: '700',
    marginBottom: 8,
  },
  carouselSubtitle: {
    ...typography.bodyLarge,
    color: colors.white,
    opacity: 0.9,
  },
  carouselImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    ...typography.h2,
    color: colors.white,
    fontWeight: '700',
    marginBottom: 8,
  },
  bannerSubtitle: {
    ...typography.bodyMedium,
    color: colors.white,
    opacity: 0.9,
    marginBottom: 16,
  },
  bannerButton: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  bannerButtonText: {
    ...typography.button,
    color: colors.primaryGreen,
    fontWeight: '600',
  },
  bannerImage: {
    marginLeft: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    ...typography.h2,
    color: colors.darkText,
    fontWeight: '600',
    marginHorizontal: 16,
    marginBottom: 4,
  },
  sectionSubtitle: {
    ...typography.bodyMedium,
    color: '#666',
    marginHorizontal: 16,
    marginBottom: 16,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  seeAllButton: {
    position: 'absolute',
    right: 16,
    top: 0,
    padding: 8,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 8,
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: (width - 48) / 2,
    backgroundColor: colors.neutralLight,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 8,
    marginBottom: 16,
    alignItems: 'center',
  },
  categoryImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
  },
  categoryName: {
    ...typography.bodyMedium,
    color: colors.darkText,
    fontWeight: '600',
    textAlign: 'center',
  },
  horizontalList: {
    paddingHorizontal: 16,
  },
  productsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 12,
  },
  seeAllText: {
    ...typography.bodyMedium,
    color: colors.primaryGreen,
    fontWeight: '600',
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  cartPopup: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: colors.primaryGreen,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  cartContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartText: {
    ...typography.bodyMedium,
    color: colors.white,
    fontWeight: '600',
    marginLeft: 8,
  },
  viewBasketText: {
    ...typography.bodyMedium,
    color: colors.white,
    fontWeight: '600',
  },
});
