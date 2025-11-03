import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { colors, typography } from '../src/theme';

export default function LoadingScreen() {
  const router = useRouter();
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.8);

  useEffect(() => {
    // Start animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    // Navigate to home after 3 seconds
    const timer = setTimeout(() => {
      router.replace('/(tabs)');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Animated.View
          style={[
            styles.iconContainer,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {/* Basket Icon */}
          <View style={styles.basketIcon}>
            <Text style={styles.basketEmoji}>🧺</Text>
            <View style={styles.pillContainer}>
              <View style={[styles.pill, styles.pill1]} />
              <View style={[styles.pill, styles.pill2]} />
              <View style={[styles.pill, styles.pill3]} />
            </View>
          </View>
        </Animated.View>

        <Animated.View style={[styles.textContainer, { opacity: fadeAnim }]}>
          <Text style={styles.title}>Getting your BIG basket ready</Text>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  iconContainer: {
    marginBottom: 40,
    alignItems: 'center',
  },
  basketIcon: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  basketEmoji: {
    fontSize: 120,
  },
  pillContainer: {
    position: 'absolute',
    top: 20,
    right: -10,
  },
  pill: {
    width: 30,
    height: 15,
    borderRadius: 8,
    marginBottom: 4,
  },
  pill1: {
    backgroundColor: colors.primaryRed,
  },
  pill2: {
    backgroundColor: colors.orange,
  },
  pill3: {
    backgroundColor: colors.primaryGreen,
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    ...typography.h1,
    color: colors.darkText,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 32,
  },
});
