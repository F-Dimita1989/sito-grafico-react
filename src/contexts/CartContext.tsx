import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Meal } from '../types/Meal';

interface CartItem extends Meal {
  amount: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (meal: Meal, amount: number) => void;
  removeFromCart: (id: string) => void;
  decrementFromCart: (id: string) => void;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Carica carrello da localStorage
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    }
  }, []);

  // Salva carrello su localStorage ad ogni modifica
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (meal: Meal, amount: number) => {
    setCartItems(prevItems => {
      const index = prevItems.findIndex(item => item.id === meal.id);
      if (index >= 0) {
        const updated = [...prevItems];
        updated[index].amount += amount;
        return updated;
      } else {
        return [...prevItems, { ...meal, amount }];
      }
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const decrementFromCart = (id: string) => {
    setCartItems(prevItems => {
      const index = prevItems.findIndex(item => item.id === id);
      if (index >= 0) {
        const updated = [...prevItems];
        if (updated[index].amount > 1) {
          updated[index].amount -= 1;
        } else {
          updated.splice(index, 1);
        }
        return updated;
      }
      return prevItems;
    });
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.amount, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      decrementFromCart,
      totalItems
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
