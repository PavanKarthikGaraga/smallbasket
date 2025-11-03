import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from './api';
import useAuthStore from '../store/authStore';
import * as SecureStore from 'expo-secure-store';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
}

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      const response = await api.post('/auth/login', credentials);
      return response.data;
    },
    onSuccess: async (data) => {
      if (data.success && data.data) {
        const { user, token } = data.data;
        await SecureStore.setItemAsync('auth-token', token);
        useAuthStore.getState().login(user, token);
        queryClient.invalidateQueries();
      }
    },
  });
};

export const useRegister = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials: RegisterCredentials) => {
      const response = await api.post('/auth/register', credentials);
      return response.data;
    },
    onSuccess: async (data) => {
      if (data.success && data.data) {
        const { user, token } = data.data;
        await SecureStore.setItemAsync('auth-token', token);
        useAuthStore.getState().login(user, token);
        queryClient.invalidateQueries();
      }
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return {
    logout: async () => {
      await SecureStore.deleteItemAsync('auth-token');
      useAuthStore.getState().logout();
      queryClient.clear();
    },
  };
};
