"use client";

import { createContext, useContext, useState } from "react";

export type Product = {
  id: string;
  name: string;
  price: number;

  image: string;     // single image (existing)
  images?: string[]; // ✅ add this (optional array)

  category?: string;
  sku: string;
};

export type CartItem = {
  id: string;
  product: Product;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];

  addToCart: (product: Product) => void;
  addItem: (product: Product) => void; // ✅ alias
  removeItem: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void; // ✅ added

  getSubtotal: () => number;
  getShipping: () => number;
  getTax: () => number;
  getTotal: () => number;
};

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  // ✅ ADD
  const addToCart = (product: Product) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);

      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...prev, { id: product.id, product, quantity: 1 }];
    });
  };

  // ✅ ALIAS
  const addItem = (product: Product) => {
    addToCart(product);
  };

  // ✅ REMOVE
  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== id));
  };

  // ✅ CLEAR CART
  const clearCart = () => {
    setItems([]);
  };

  // ✅ UPDATE QTY
  const updateQuantity = (id: string, qty: number) => {
    if (qty <= 0) return removeItem(id);

    setItems((prev) =>
      prev.map((i) =>
        i.product.id === id ? { ...i, quantity: qty } : i
      )
    );
  };

  // ✅ CALCULATIONS
  const getSubtotal = () => {
    return items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  };

  const getShipping = () => {
    return getSubtotal() > 5000 ? 0 : 200;
  };

  const getTax = () => {
    return getSubtotal() * 0.05;
  };

  const getTotal = () => {
    return getSubtotal() + getShipping() + getTax();
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        addItem,      // ✅ added
        removeItem,
        updateQuantity,
        clearCart,    // ✅ added
        getSubtotal,
        getShipping,
        getTax,
        getTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// ✅ HOOK
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
};