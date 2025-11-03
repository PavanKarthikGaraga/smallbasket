import api from './axios';
import { endpoints } from './endpoints';

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  mrp: number;
  unit: string;
  sizes?: Array<{
    size: string;
    price: number;
    mrp: number;
  }>;
  image: string;
  category: string;
  discount?: number;
  rating?: number;
  reviews?: number;
  deliveryTime?: string;
  description?: string;
}

export interface ProductsResponse {
  products: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface CategoriesResponse {
  data: string[];
}

// Get all products with optional filters
export const getProducts = async (
  params?: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
    sort?: string;
  }
): Promise<ProductsResponse> => {
  try {
    const queryParams = new URLSearchParams();

    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.category) queryParams.append('category', params.category);
    if (params?.search) queryParams.append('search', params.search);
    if (params?.sort) queryParams.append('sort', params.sort);

    const url = `${endpoints.products.list}${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;

    const response = await api.get(url);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

// Get product by ID
export const getProductById = async (id: string): Promise<Product> => {
  try {
    const response = await api.get(endpoints.products.details(id));
    return response.data.data;
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
};

// Get all categories
export const getCategories = async (): Promise<string[]> => {
  try {
    const response = await api.get(endpoints.products.categories);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};
