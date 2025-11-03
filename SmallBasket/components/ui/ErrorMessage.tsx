import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../../constants/Colors';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  retryText?: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  onRetry,
  retryText = 'Retry',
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
      <Text
        style={{
          fontSize: 16,
          color: Colors.accent.red,
          textAlign: 'center',
          marginBottom: 16,
        }}
      >
        {message}
      </Text>
      {onRetry && (
        <TouchableOpacity
          style={{
            backgroundColor: Colors.primary.green,
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 6,
          }}
          onPress={onRetry}
        >
          <Text
            style={{
              color: 'white',
              fontSize: 14,
              fontWeight: '600',
            }}
          >
            {retryText}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
