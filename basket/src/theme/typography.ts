import { TextStyle } from 'react-native';

export const typography = {
  // Headings
  h1: {
    fontSize: 32,
    fontFamily: 'Poppins_700Bold',
    lineHeight: 40,
  } as TextStyle,

  h2: {
    fontSize: 24,
    fontFamily: 'Poppins_600SemiBold',
    lineHeight: 32,
  } as TextStyle,

  h3: {
    fontSize: 20,
    fontFamily: 'Poppins_600SemiBold',
    lineHeight: 28,
  } as TextStyle,

  // Body text
  bodyLarge: {
    fontSize: 16,
    fontFamily: 'Poppins_400Regular',
    lineHeight: 24,
  } as TextStyle,

  bodyMedium: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    lineHeight: 20,
  } as TextStyle,

  bodySmall: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    lineHeight: 16,
  } as TextStyle,

  // Button text
  button: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    lineHeight: 24,
  } as TextStyle,

  // Caption
  caption: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    lineHeight: 16,
  } as TextStyle,
} as const;
