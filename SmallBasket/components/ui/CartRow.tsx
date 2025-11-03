import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Colors } from '../../constants/Colors';

interface CartRowProps {
  item: {
    productId: string;
    name: string;
    brand: string;
    unit: string;
    quantity: number;
    price: number;
    image: string;
  };
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export const CartRow: React.FC<CartRowProps> = ({
  item,
  onUpdateQuantity,
  onRemove,
}) => {
  const total = item.price * item.quantity;

  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 12,
        marginVertical: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
      }}
    >
      <Image
        source={{ uri: item.image }}
        style={{
          width: 60,
          height: 60,
          borderRadius: 8,
          resizeMode: 'cover',
        }}
      />

      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text
          style={{
            fontSize: 14,
            color: Colors.gray[500],
            fontWeight: '500',
          }}
        >
          {item.brand}
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: Colors.text.primary,
            fontWeight: '600',
            marginTop: 2,
          }}
          numberOfLines={2}
        >
          {item.name}
        </Text>
        <Text
          style={{
            fontSize: 12,
            color: Colors.gray[500],
            marginTop: 2,
          }}
        >
          {item.unit}
        </Text>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 8,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: Colors.text.primary,
            }}
          >
            ₹{total}
          </Text>

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: Colors.gray[100],
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={() => onUpdateQuantity(item.productId, item.quantity - 1)}
            >
              <Text style={{ fontSize: 18, fontWeight: 'bold', color: Colors.text.primary }}>
                -
              </Text>
            </TouchableOpacity>

            <Text
              style={{
                fontSize: 16,
                fontWeight: '600',
                color: Colors.text.primary,
                marginHorizontal: 12,
                minWidth: 24,
                textAlign: 'center',
              }}
            >
              {item.quantity}
            </Text>

            <TouchableOpacity
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: Colors.primary.green,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onPress={() => onUpdateQuantity(item.productId, item.quantity + 1)}
            >
              <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'white' }}>
                +
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={{
          padding: 4,
          marginLeft: 8,
        }}
        onPress={() => onRemove(item.productId)}
      >
        <Text style={{ fontSize: 20, color: Colors.accent.red }}>×</Text>
      </TouchableOpacity>
    </View>
  );
};
