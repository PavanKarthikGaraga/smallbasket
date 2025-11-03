import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Image,
  Dimensions,
} from 'react-native';
import { Link, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useProducts, useCategories } from '../../services/productApi';
import { useAddToCart } from '../../services/cartApi';
import { ProductCard } from '../../components/ui/ProductCard';
import { CategoryCard } from '../../components/ui/CategoryCard';
import { Loading } from '../../components/ui/Loading';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { Colors } from '../../constants/Colors';
import useCartStore from '../../store/cartStore';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { data: categories, isLoading: categoriesLoading, error: categoriesError } = useCategories();
  const { data: productsData, isLoading: productsLoading, error: productsError } = useProducts({
    limit: 20,
    sort: 'name',
  });
  const addToCartMutation = useAddToCart();

  const handleCategoryPress = (category: string) => {
    router.push(`/category/${encodeURIComponent(category)}`);
  };

  const handleProductPress = (productId: string) => {
    router.push(`/product/${productId}`);
  };

  const handleAddToCart = async (product: any) => {
    try {
      await addToCartMutation.mutateAsync({
        productId: product._id,
        quantity: 1,
        price: product.price,
      });
    } catch (error) {
      console.error('Failed to add to cart:', error);
    }
  };

  if (categoriesLoading || productsLoading) {
    return <Loading text="Loading products..." />;
  }

  if (categoriesError || productsError) {
    return (
      <ErrorMessage
        message="Failed to load products. Please try again."
        onRetry={() => {
          // Refetch will happen automatically due to React Query
        }}
      />
    );
  }

  const products = productsData?.data?.products || [];

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background.primary }}>
      <StatusBar style="dark" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View
          style={{
            paddingTop: 50,
            paddingHorizontal: 20,
            paddingBottom: 20,
            backgroundColor: Colors.primary.green,
          }}
        >
          <Text
            style={{
              fontSize: 28,
              fontWeight: 'bold',
              color: 'white',
              marginBottom: 4,
            }}
          >
            SmallBasket
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: 'white',
              opacity: 0.9,
            }}
          >
            Fresh groceries delivered to your doorstep
          </Text>
        </View>

        {/* Banner */}
        <View style={{ padding: 20 }}>
          <View
            style={{
              backgroundColor: Colors.primary.highlightGreen,
              borderRadius: 12,
              padding: 20,
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: Colors.text.primary,
                textAlign: 'center',
                marginBottom: 8,
              }}
            >
              Welcome to SmallBasket!
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: Colors.text.primary,
                textAlign: 'center',
                opacity: 0.8,
              }}
            >
              Get fresh groceries delivered within 20-30km radius
            </Text>
          </View>
        </View>

        {/* Categories */}
        {categories && categories.data && (
          <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: 'bold',
                color: Colors.text.primary,
                marginBottom: 12,
              }}
            >
              Shop by Category
            </Text>
            <FlatList
              data={categories.data}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <CategoryCard
                  category={item}
                  onPress={() => handleCategoryPress(item)}
                />
              )}
              contentContainerStyle={{ paddingRight: 20 }}
            />
          </View>
        )}

        {/* Recommended Products */}
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: 'bold',
                color: Colors.text.primary,
              }}
            >
              Recommended for You
            </Text>
            <TouchableOpacity>
              <Text
                style={{
                  fontSize: 14,
                  color: Colors.primary.green,
                  fontWeight: '600',
                }}
              >
                View All
              </Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={products}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                onPress={() => handleProductPress(item._id)}
                onAddToCart={() => handleAddToCart(item)}
              />
            )}
            contentContainerStyle={{ paddingRight: 20 }}
          />
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}
