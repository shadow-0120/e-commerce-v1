import { create } from 'zustand';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface StoreState {
  cart: CartItem[];
  lastViewedProduct: Product | null;
  isCartOpen: boolean;
  theme: 'light' | 'dark';
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setLastViewedProduct: (product: Product) => void;
  setCartOpen: (isOpen: boolean) => void;
  toggleTheme: () => void;
}

export const useStore = create<StoreState>((set) => ({
  cart: [],
  lastViewedProduct: null,
  isCartOpen: false,
  theme: 'dark',
  addToCart: (product, quantity = 1) =>
    set((state) => {
      const existing = state.cart.find((item) => item.id === product.id);
      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
          isCartOpen: true,
        };
      }
      return { cart: [...state.cart, { ...product, quantity }], isCartOpen: true };
    }),
  removeFromCart: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== productId),
    })),
  updateQuantity: (productId, quantity) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
      ),
    })),
  setLastViewedProduct: (product) => set({ lastViewedProduct: product }),
  setCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
  toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
}));
