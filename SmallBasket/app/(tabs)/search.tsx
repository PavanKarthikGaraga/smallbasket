import React from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../../constants/Colors';

export default function SearchScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background.primary }}>
      <Text style={{ fontSize: 18, color: Colors.text.primary }}>Search Screen - Coming Soon</Text>
    </View>
  );
}
