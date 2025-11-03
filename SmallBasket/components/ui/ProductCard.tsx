import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Colors } from '../../constants/Colors';
import { Button } from './Button';

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    brand: string;
    price: number;
    mrp: number;
    unit: string;
    image: string;
    category: string;
    stock: number;
  };
  onPress: () => void;
  onAddToCart?: () => void;
  showAddToCart?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onPress,
  onAddToCart,
  showAddToCart = true,
}) => {
  const discountPercentage = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <TouchableOpacity
      style={{
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 12,
        margin: 4,
        width: 160,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
      }}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={{ position: 'relative' }}>
        <Image
          source={{ uri: product.image }}
          style={{
            width: '100%',
            height: 120,
            borderRadius: 8,
            resizeMode: 'cover',
          }}
        />
        {discountPercentage > 0 && (
          <View
            style={{
              position: 'absolute',
              top: 4,
              left: 4,
              backgroundColor: Colors.accent.red,
              paddingHorizontal: 6,
              paddingVertical: 2,
              borderRadius: 4,
            }}
          >
            <Text style={{ color: 'white', fontSize: 10, fontWeight: 'bold' }}>
              {discountPercentage}% OFF
            </Text>
          </View>
        )}
      </View>

      <View style={{ marginTop: 8 }}>
        <Text
          style={{
            fontSize: 12,
            color: Colors.gray[500],
            fontWeight: '500',
          }}
          numberOfLines={1}
        >
          {product.brand}
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: Colors.text.primary,
            fontWeight: '600',
            marginTop: 2,
          }}
          numberOfLines={2}
        >
          {product.name}
        </Text>
        <Text
          style={{
            fontSize: 12,
            color: Colors.gray[500],
            marginTop: 2,
          }}
        >
          {product.unit}
        </Text>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: Colors.text.primary,
            }}
          >
            ₹{product.price}
          </Text>
          {product.mrp > product.price && (
            <Text
              style={{
                fontSize: 12,
                color: Colors.gray[400],
                textDecorationLine: 'line-through',
                marginLeft: 6,
              }}
            >
              ₹{product.mrp}
            </Text>
          )}
        </View>

        {showAddToCart && (
          <Button
            title="Add"
            onPress={(e) => {
              e.stopPropagation();
              onAddToCart?.();
            }}
            size="sm"
            style={{ marginTop: 8, paddingHorizontal: 12, paddingVertical: 6 }}
            textStyle={{ fontSize: 12 }}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};
