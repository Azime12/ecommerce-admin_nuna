import type { Product, Category, User } from '../types';

const API_BASE = 'https://fakestoreapi.com';

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

export const api = {
  products: {
    getAll: (): Promise<Product[]> => {
      return request<Product[]>('/products');
    },

    getById: (id: number): Promise<Product> => {
      return request<Product>(`/products/${id}`);
    },

    getByCategory: (category: string): Promise<Product[]> => {
      return request<Product[]>(`/products/category/${category}`);
    },

    create: (product: Omit<Product, 'id' | 'rating'>): Promise<Product> => {
      return request<Product>('/products', {
        method: 'POST',
        body: JSON.stringify(product),
      });
    },

    update: (id: number, product: Partial<Product>): Promise<Product> => {
      return request<Product>(`/products/${id}`, {
        method: 'PUT',
        body: JSON.stringify(product),
      });
    },

    delete: (id: number): Promise<void> => {
      return request<void>(`/products/${id}`, {
        method: 'DELETE',
      });
    },
  },

  categories: {
    getAll: (): Promise<string[]> => {
      return request<string[]>('/products/categories');
    },
  },

  auth: {
    login: (username: string, password: string): Promise<{ token: string }> => {
      return request<{ token: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });
    },
  },
};

export default api;