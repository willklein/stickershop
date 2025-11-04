'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Sticker, CartItem, CartContextType } from '@/types';

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (sticker: Sticker) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.sticker.id === sticker.id);

      if (existingItem) {
        return prevItems.map((item) =>
          item.sticker.id === sticker.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevItems, { sticker, quantity: 1 }];
    });
  };

  const removeFromCart = (stickerId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.sticker.id !== stickerId));
  };

  const updateQuantity = (stickerId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(stickerId);
      return;
    }

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.sticker.id === stickerId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + item.sticker.price * item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
