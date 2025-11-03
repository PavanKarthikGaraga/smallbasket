import React, { useEffect, useMemo } from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  Dimensions,
  Animated,
} from 'react-native';
import { colors } from '../theme';

const { width } = Dimensions.get('window');

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width: widthProp = '100%',
  height = 20,
  borderRadius = 4,
  style,
}) => {
  const opacityAnim = useMemo(() => new Animated.Value(0.5), []);

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.5,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();

    return () => {
      animation.stop();
    };
  }, [opacityAnim]);

  return (
    <Animated.View
      style={[
        styles.skeleton,
        {
          height,
          borderRadius,
          opacity: opacityAnim,
        },
        typeof widthProp === 'number' ? { width: widthProp } : null,
        style,
      ].filter(Boolean)}
    />
  );
};

export const ProductCardSkeleton: React.FC = () => {
  const cardWidth = (width - 48) / 2;

  return (
    <View style={[styles.card, { width: cardWidth }]}>
      <Skeleton height={120} borderRadius={12} style={styles.imageSkeleton} />
      <View style={styles.content}>
        <Skeleton width="60%" height={12} style={styles.categorySkeleton} />
        <Skeleton width="90%" height={16} style={styles.nameSkeleton} />
        <Skeleton width="40%" height={12} style={styles.unitSkeleton} />
        <Skeleton width="50%" height={18} style={styles.priceSkeleton} />
        <Skeleton width="70%" height={32} borderRadius={8} style={styles.buttonSkeleton} />
      </View>
    </View>
  );
};

export const CategorySkeleton: React.FC = () => {
  return (
    <View style={styles.categoryContainer}>
      <Skeleton
        key="category-skeleton-1"
        width={80}
        height={32}
        borderRadius={20}
        style={styles.categoryPillSkeleton}
      />
      <Skeleton
        key="category-skeleton-2"
        width={80}
        height={32}
        borderRadius={20}
        style={styles.categoryPillSkeleton}
      />
      <Skeleton
        key="category-skeleton-3"
        width={80}
        height={32}
        borderRadius={20}
        style={styles.categoryPillSkeleton}
      />
      <Skeleton
        key="category-skeleton-4"
        width={80}
        height={32}
        borderRadius={20}
        style={styles.categoryPillSkeleton}
      />
      <Skeleton
        key="category-skeleton-5"
        width={80}
        height={32}
        borderRadius={20}
        style={styles.categoryPillSkeleton}
      />
      <Skeleton
        key="category-skeleton-6"
        width={80}
        height={32}
        borderRadius={20}
        style={styles.categoryPillSkeleton}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: colors.neutralLight,
  },
  card: {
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
  imageSkeleton: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  content: {
    padding: 12,
  },
  categorySkeleton: {
    marginBottom: 8,
  },
  nameSkeleton: {
    marginBottom: 4,
  },
  unitSkeleton: {
    marginBottom: 8,
  },
  priceSkeleton: {
    marginBottom: 8,
  },
  buttonSkeleton: {
    marginTop: 8,
  },
  categoryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  categoryPillSkeleton: {
    marginRight: 8,
  },
});
