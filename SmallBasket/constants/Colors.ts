// BigBasket-inspired color palette
export const Colors = {
  // Primary Colors
  primary: {
    green: '#5E9400',
    darkGreen: '#4C7A00',
    highlightGreen: '#A0CD4A',
  },

  // Semantic Colors
  accent: {
    red: '#CC0000',
  },

  // Text Colors
  text: {
    primary: '#101010',
    muted: '#6B7280',
  },

  // Background Colors
  background: {
    primary: '#FFFFFF',
    soft: '#F8FAFC',
    border: '#E5E7EB',
  },

  // Status Colors
  status: {
    success: '#5E9400',
    error: '#CC0000',
    warning: '#F59E0B',
    info: '#3B82F6',
  },

  // Gray Scale
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
} as const;

export type ColorScheme = typeof Colors;