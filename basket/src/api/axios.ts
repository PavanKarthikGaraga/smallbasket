import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: __DEV__
    ? 'http://10.123.47.98:5000/api' // Use Wi-Fi IP address for development (Expo on device/emulator)
    : 'http://localhost:5000/api', // Use localhost for production
  timeout: 5000, // Reduced timeout for faster fallback
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  async (config) => {
    console.log('🚀 API Request:', config.method?.toUpperCase(), config.url);
    try {
      const token = await AsyncStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
  } catch (error) {
    console.error('Error getting auth token:', error);
    }
    return config;
  },
  (error) => {
    console.error('🚨 Request Error:', error);
    throw error;
  }
);

// Response interceptor
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      try {
        await AsyncStorage.removeItem('authToken');
        await AsyncStorage.removeItem('user');
      } catch (storageError) {
        console.error('Error clearing storage:', storageError);
      }
    }
    throw error; // Propagate the error to the caller
  }
);

// Test API connectivity
export const testConnection = async () => {
  try {
    const response = await api.get('/');
    console.log('🔗 Backend Connection Test:', response.data);
    return true;
  } catch (error: any) {
    console.error('🔗 Backend Connection Failed:', error?.message || error);
    return false;
  }
};

export default api;
