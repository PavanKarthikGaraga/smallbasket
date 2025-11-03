export const colors = {
  primaryGreen: '#5E9400', // Updated primary green color
  primaryRed: '#E74C3C',
  darkText: '#000000', // Black text color
  white: '#FFFFFF',
  neutralLight: '#F8F9FA',
  lightGreen: '#A8E6CF',
  discountGreen: '#27AE60',
  orange: '#FF6B35', // For discount badges
} as const;

export type ColorScheme = typeof colors;
