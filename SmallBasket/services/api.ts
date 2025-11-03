import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import useAuthStore from '../store/authStore';
import { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { ApiResponse } from '../../backend/src/types';

// Create axios instance
const api = axios.create({
  baseURL: __DEV__ ? 'http://localhost:5000' : 'https://your-production-api.com',
  timeout: 10000,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync('auth-token');
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError<ApiResponse<any>>) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      await SecureStore.deleteItemAsync('auth-token');
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export default api;
