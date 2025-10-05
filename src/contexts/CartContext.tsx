import React, { createContext, useContext, useReducer, ReactNode } from 'react';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  rating: string;
  reviews: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface PackingDesign {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

interface CartState {
  items: CartItem[];
  selectedPackingDesign: PackingDesign | null;
  hamperQuantity: number;
  isOpen: boolean;
  isDrawerOpen: boolean;
  step: 'products' | 'packing' | 'checkout';
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: Product }
  | { type: 'REMOVE_ITEM'; payload: number }
  | { type: 'UPDATE_QUANTITY'; payload: { id: number; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_PACKING_DESIGN'; payload: PackingDesign }
  | { type: 'SET_HAMPER_QUANTITY'; payload: number }
  | { type: 'SET_CART_OPEN'; payload: boolean }
  | { type: 'SET_DRAWER_OPEN'; payload: boolean }
  | { type: 'SET_STEP'; payload: 'products' | 'packing' | 'checkout' };

const initialState: CartState = {
  items: [],
  selectedPackingDesign: null,
  hamperQuantity: 1,
  isOpen: false,
  isDrawerOpen: false,
  step: 'products'
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM':
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
          isDrawerOpen: true
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
        isDrawerOpen: true
      };

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };

    case 'UPDATE_QUANTITY':
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(item => item.id !== action.payload.id)
        };
      }
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };

    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
        selectedPackingDesign: null,
        hamperQuantity: 1,
        step: 'products'
      };

    case 'SET_PACKING_DESIGN':
      return {
        ...state,
        selectedPackingDesign: action.payload
      };

    case 'SET_HAMPER_QUANTITY':
      return {
        ...state,
        hamperQuantity: action.payload
      };

    case 'SET_CART_OPEN':
      return {
        ...state,
        isOpen: action.payload
      };

    case 'SET_DRAWER_OPEN':
      return {
        ...state,
        isDrawerOpen: action.payload
      };

    case 'SET_STEP':
      return {
        ...state,
        step: action.payload
      };

    default:
      return state;
  }
};

interface CartContextType {
  state: CartState;
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  setPackingDesign: (design: PackingDesign) => void;
  setHamperQuantity: (quantity: number) => void;
  setCartOpen: (open: boolean) => void;
  setDrawerOpen: (open: boolean) => void;
  setStep: (step: 'products' | 'packing' | 'checkout') => void;
  getTotalPrice: () => number;
  getItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addToCart = (product: Product) => {
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  const removeFromCart = (id: number) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const updateQuantity = (id: number, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const setPackingDesign = (design: PackingDesign) => {
    dispatch({ type: 'SET_PACKING_DESIGN', payload: design });
  };

  const setHamperQuantity = (quantity: number) => {
    dispatch({ type: 'SET_HAMPER_QUANTITY', payload: quantity });
  };

  const setCartOpen = (open: boolean) => {
    dispatch({ type: 'SET_CART_OPEN', payload: open });
  };

  const setDrawerOpen = (open: boolean) => {
    dispatch({ type: 'SET_DRAWER_OPEN', payload: open });
  };

  const setStep = (step: 'products' | 'packing' | 'checkout') => {
    dispatch({ type: 'SET_STEP', payload: step });
  };

  const getTotalPrice = () => {
    const itemsTotal = state.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    const packingPrice = state.selectedPackingDesign?.price || 0;
    const hamperTotal = (itemsTotal + packingPrice) * state.hamperQuantity;
    return hamperTotal;
  };

  const getItemCount = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  const value: CartContextType = {
    state,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    setPackingDesign,
    setHamperQuantity,
    setCartOpen,
    setDrawerOpen,
    setStep,
    getTotalPrice,
    getItemCount
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};