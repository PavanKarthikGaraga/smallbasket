import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Custom storage adapter for AsyncStorage
const asyncStorage = {
  getItem: async (name: string) => {
    const value = await AsyncStorage.getItem(name);
    return value ? JSON.parse(value) : null;
  },
  setItem: async (name: string, value: any) => {
    await AsyncStorage.setItem(name, JSON.stringify(value));
  },
  removeItem: async (name: string) => {
    await AsyncStorage.removeItem(name);
  },
};

interface CartItem {
  productId: string;
  name: string;
  brand: string;
  unit: string;
  quantity: number;
  price: number;
  image: string;
}

interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  setCart: (items: CartItem[]) => void;
  getTotal: () => number;
  getItemCount: () => number;
}

const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      itemCount: 0,

      addItem: (item) => {
        const { items } = get();
        const existingItemIndex = items.findIndex(
          (cartItem) => cartItem.productId === item.productId
        );

        let newItems: CartItem[];

        if (existingItemIndex > -1) {
          // Update existing item quantity
          newItems = [...items];
          newItems[existingItemIndex].quantity += item.quantity || 1;
        } else {
          // Add new item
          newItems = [
            ...items,
            {
              ...item,
              quantity: item.quantity || 1,
            },
          ];
        }

        const total = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

        set({
          items: newItems,
          total,
          itemCount,
        });
      },

      updateQuantity: (productId: string, quantity: number) => {
        const { items } = get();

        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        const newItems = items.map((item) =>
          item.productId === productId ? { ...item, quantity } : item
        );

        const total = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

        set({
          items: newItems,
          total,
          itemCount,
        });
      },

      removeItem: (productId: string) => {
        const { items } = get();
        const newItems = items.filter((item) => item.productId !== productId);

        const total = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

        set({
          items: newItems,
          total,
          itemCount,
        });
      },

      clearCart: () => {
        set({
          items: [],
          total: 0,
          itemCount: 0,
        });
      },

      setCart: (items: CartItem[]) => {
        const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

        set({
          items,
          total,
          itemCount,
        });
      },

      getTotal: () => get().total,

      getItemCount: () => get().itemCount,
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => asyncStorage),
    }
  )
);

export default useCartStore;
