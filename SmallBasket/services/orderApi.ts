import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from './api';

export interface OrderItem {
  productId: string;
  name: string;
  brand: string;
  unit: string;
  quantity: number;
  price: number;
  image: string;
}

export interface TimelineEntry {
  status: string;
  timestamp: string;
  description: string;
}

export interface Order {
  _id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'CONFIRMED' | 'PICKING' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED';
  otp?: string;
  address: {
    name: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    latitude?: number;
    longitude?: number;
  };
  timeline: TimelineEntry[];
  createdAt: string;
  updatedAt: string;
}

export const useOrders = (page = 1, limit = 20) => {
  return useQuery({
    queryKey: ['orders', page, limit],
    queryFn: async () => {
      const response = await api.get(`/orders?page=${page}&limit=${limit}`);
      return response.data;
    },
  });
};

export const useOrder = (id: string) => {
  return useQuery({
    queryKey: ['order', id],
    queryFn: async () => {
      const response = await api.get(`/orders/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
};

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      status,
      otp,
    }: {
      id: string;
      status: Order['status'];
      otp?: string;
    }) => {
      const response = await api.post(`/orders/${id}/status`, { status, otp });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['order'] });
    },
  });
};
