import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { Colors } from '../../constants/Colors';

interface LoadingProps {
  text?: string;
  size?: 'small' | 'large';
  color?: string;
}

export const Loading: React.FC<LoadingProps> = ({
  text = 'Loading...',
  size = 'large',
  color = Colors.primary.green,
}) => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
      }}
    >
      <ActivityIndicator size={size} color={color} />
      {text && (
        <Text
          style={{
            marginTop: 12,
            fontSize: 16,
            color: Colors.text.primary,
            textAlign: 'center',
          }}
        >
          {text}
        </Text>
      )}
    </View>
  );
};
