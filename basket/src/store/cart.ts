import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  unit: string;
  category: string;
}

interface CartState {
  items: CartItem[];
  totalItems: number;
  totalAmount: number;

  // Actions
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getItemQuantity: (itemId: string) => number;
  isInCart: (itemId: string) => boolean;
}

const calculateTotals = (items: CartItem[]) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  return { totalItems, totalAmount };
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      totalItems: 0,
      totalAmount: 0,

      addItem: (newItem: Omit<CartItem, 'quantity'>) => {
        const { items } = get();
        const existingItemIndex = items.findIndex(item => item.id === newItem.id);

        let updatedItems: CartItem[];

        if (existingItemIndex >= 0) {
          // Item exists, increase quantity
          updatedItems = items.map((item, index) =>
            index === existingItemIndex
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          // New item, add with quantity 1
          updatedItems = [...items, { ...newItem, quantity: 1 }];
        }

        const totals = calculateTotals(updatedItems);
        set({ items: updatedItems, ...totals });
      },

      removeItem: (itemId: string) => {
        const { items } = get();
        const updatedItems = items.filter(item => item.id !== itemId);
        const totals = calculateTotals(updatedItems);
        set({ items: updatedItems, ...totals });
      },

      updateQuantity: (itemId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }

        const { items } = get();
        const updatedItems = items.map(item =>
          item.id === itemId ? { ...item, quantity } : item
        );
        const totals = calculateTotals(updatedItems);
        set({ items: updatedItems, ...totals });
      },

      clearCart: () => {
        set({ items: [], totalItems: 0, totalAmount: 0 });
      },

      getItemQuantity: (itemId: string) => {
        const { items } = get();
        const foundItem = items.find(item => item.id === itemId);
        return foundItem?.quantity || 0;
      },

      isInCart: (itemId: string) => {
        const { items } = get();
        return items.some(item => item.id === itemId);
      },
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
