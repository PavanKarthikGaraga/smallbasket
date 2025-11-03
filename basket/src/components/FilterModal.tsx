import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from '../theme';
import { Button } from './Button';

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  onApply: (filters: FilterState) => void;
}

interface FilterState {
  sortBy: string;
  categories: string[];
  brands: string[];
  priceRange: [number, number];
  discount: string[];
  packSize: string[];
  rating: number;
  countryOfOrigin: string[];
  foodPreference: string[];
  millets: string[];
  store: string[];
}

const sortOptions = [
  { id: 'relevance', label: 'Relevance' },
  { id: 'price-low-high', label: 'Price - Low to High' },
  { id: 'price-high-low', label: 'Price - High to Low' },
  { id: 'saving-high-low', label: 'Rupee Saving - High to Low' },
  { id: 'saving-low-high', label: 'Rupee Saving - Low to High' },
  { id: 'discount-high-low', label: '% Off - High to Low' },
];

const filterCategories = [
  'Categories',
  'Brands',
  'Price',
  'Discount',
  'Pack Size',
  'Product Rating',
  'Country Of Origin',
  'Food Preference',
  'Millets',
  'Store',
];

export const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  onClose,
  onApply,
}) => {
  const [selectedCategory, setSelectedCategory] = useState('Sort by');
  const [filters, setFilters] = useState<FilterState>({
    sortBy: 'relevance',
    categories: [],
    brands: [],
    priceRange: [0, 1000],
    discount: [],
    packSize: [],
    rating: 0,
    countryOfOrigin: [],
    foodPreference: [],
    millets: [],
    store: [],
  });

  const handleClear = () => {
    setFilters({
      sortBy: 'relevance',
      categories: [],
      brands: [],
      priceRange: [0, 1000],
      discount: [],
      packSize: [],
      rating: 0,
      countryOfOrigin: [],
      foodPreference: [],
      millets: [],
      store: [],
    });
  };

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const renderSortOption = ({ item }: { item: typeof sortOptions[0] }) => (
    <TouchableOpacity
      style={styles.sortOption}
      onPress={() => setFilters({ ...filters, sortBy: item.id })}
    >
      <View style={styles.radioButton}>
        {filters.sortBy === item.id && <View style={styles.radioSelected} />}
      </View>
      <Text style={styles.sortOptionText}>{item.label}</Text>
    </TouchableOpacity>
  );

  const renderLeftPanel = () => (
    <View style={styles.leftPanel}>
      <TouchableOpacity
        style={[
          styles.categoryItem,
          selectedCategory === 'Sort by' && styles.selectedCategoryItem,
        ]}
        onPress={() => setSelectedCategory('Sort by')}
      >
        <Text style={styles.categoryText}>Sort by</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>1</Text>
        </View>
      </TouchableOpacity>
      
      {filterCategories.map((category) => (
        <TouchableOpacity
          key={category}
          style={[
            styles.categoryItem,
            selectedCategory === category && styles.selectedCategoryItem,
          ]}
          onPress={() => setSelectedCategory(category)}
        >
          <Text style={styles.categoryText}>{category}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderRightPanel = () => {
    if (selectedCategory === 'Sort by') {
      return (
        <View style={styles.rightPanel}>
          <FlatList
            data={sortOptions}
            renderItem={renderSortOption}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
          />
        </View>
      );
    }

    return (
      <View style={styles.rightPanel}>
        <Text style={styles.comingSoonText}>
          {selectedCategory} filters coming soon...
        </Text>
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Filters</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={colors.darkText} />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {renderLeftPanel()}
          {renderRightPanel()}
        </View>

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
          <Button
            title="Show 22 Products"
            onPress={handleApply}
            style={styles.applyButton}
          />
        </View>
      </SafeAreaView>
    </Modal>
  );
};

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
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    ...typography.h2,
    color: colors.darkText,
    fontWeight: '600',
  },
  closeButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
  },
  leftPanel: {
    width: '40%',
    backgroundColor: colors.neutralLight,
    paddingVertical: 16,
  },
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  selectedCategoryItem: {
    backgroundColor: colors.white,
    borderRightWidth: 3,
    borderRightColor: colors.primaryGreen,
  },
  categoryText: {
    ...typography.bodyMedium,
    color: colors.darkText,
    fontWeight: '500',
  },
  badge: {
    backgroundColor: colors.primaryRed,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  badgeText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '600',
  },
  rightPanel: {
    flex: 1,
    padding: 16,
  },
  sortOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.primaryGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  radioSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primaryGreen,
  },
  sortOptionText: {
    ...typography.bodyMedium,
    color: colors.darkText,
  },
  comingSoonText: {
    ...typography.bodyLarge,
    color: '#666',
    textAlign: 'center',
    marginTop: 40,
  },
  bottomActions: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    gap: 12,
  },
  clearButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primaryGreen,
  },
  clearButtonText: {
    ...typography.button,
    color: colors.primaryGreen,
    fontWeight: '600',
  },
  applyButton: {
    flex: 2,
  },
});
