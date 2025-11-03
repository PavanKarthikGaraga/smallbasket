import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { colors, typography } from '../theme';

interface CategoryPillProps {
  title: string;
  isActive?: boolean;
  onPress: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const CategoryPill: React.FC<CategoryPillProps> = ({
  title,
  isActive = false,
  onPress,
  style,
  textStyle,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        isActive && styles.activeContainer,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text
        style={[
          styles.text,
          isActive && styles.activeText,
          textStyle,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.neutralLight,
    marginRight: 8,
    marginBottom: 8,
  },
  activeContainer: {
    backgroundColor: colors.primaryGreen,
  },
  text: {
    ...typography.bodyMedium,
    color: colors.darkText,
    fontWeight: '500',
  },
  activeText: {
    color: colors.white,
  },
});
