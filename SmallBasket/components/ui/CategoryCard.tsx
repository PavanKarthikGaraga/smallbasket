import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../../constants/Colors';

interface CategoryCardProps {
  category: string;
  icon?: string;
  isSelected?: boolean;
  onPress: () => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  icon,
  isSelected = false,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={{
        backgroundColor: isSelected ? Colors.primary.green : 'white',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        margin: 4,
        minWidth: 100,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
        borderWidth: 1,
        borderColor: isSelected ? Colors.primary.green : Colors.gray[200],
      }}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {icon && (
        <Text style={{ fontSize: 24, marginBottom: 4 }}>
          {icon}
        </Text>
      )}
      <Text
        style={{
          fontSize: 14,
          fontWeight: '600',
          color: isSelected ? 'white' : Colors.text.primary,
          textAlign: 'center',
        }}
        numberOfLines={2}
      >
        {category}
      </Text>
    </TouchableOpacity>
  );
};
