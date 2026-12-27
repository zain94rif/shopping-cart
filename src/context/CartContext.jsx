import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { CartContext } from './contexts';

const loadFromStorage = (key, defaultValue) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch {
    return defaultValue;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => loadFromStorage('sc_cart', []));
  const [toasts, setToasts] = useState([]);

  // Persist cart to localStorage
  useEffect(() => {
    localStorage.setItem('sc_cart', JSON.stringify(cart));
  }, [cart]);

  // Toast Notification Helpers
  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Cart Operations
  const addToCart = useCallback((product, quantityToAdd = 1) => {
    if (product.stock <= 0) {
      addToast(`Stok ${product.name} sedang habis`, 'error');
      return false;
    }

    const existingItem = cart.find((item) => item.product.id === product.id);
    const currentQty = existingItem ? existingItem.quantity : 0;
    if (currentQty + quantityToAdd > product.stock) {
      addToast(`Maksimal stok tersedia untuk ${product.name} adalah ${product.stock}`, 'error');
      return false;
    }

    setCart((prevCart) => {
      const found = prevCart.find((item) => item.product.id === product.id);
      if (found) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, product, quantity: Math.min(product.stock, item.quantity + quantityToAdd) }
            : item
        );
      }
      return [...prevCart, { product, quantity: quantityToAdd }];
    });
    addToast(`${product.name} ditambahkan ke keranjang`);
    return true;
  }, [cart, addToast]);

  const removeFromCart = useCallback((productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId, change, maxStock) => {
    const item = cart.find((i) => i.product.id === productId);
    if (!item) return;

    const limit = maxStock ?? item.product.stock ?? Infinity;
    const newQty = item.quantity + change;
    if (newQty > limit) {
      addToast(`Maksimal stok tersedia adalah ${limit}`, 'error');
      return;
    }

    setCart((prevCart) =>
      prevCart.map((i) => {
        if (i.product.id === productId) {
          // Kuantitas minimal adalah 1
          return { ...i, quantity: newQty < 1 ? 1 : newQty };
        }
        return i;
      })
    );
  }, [cart, addToast]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  // Derived States
  const totalQuantity = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  const totalPrice = useMemo(() => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }, [cart]);

  const isInCart = useCallback((productId) => {
    return cart.some((item) => item.product.id === productId);
  }, [cart]);

  const value = useMemo(() => ({
    cart,
    toasts,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalQuantity,
    totalPrice,
    isInCart,
    addToast,
    removeToast
  }), [
    cart,
    toasts,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalQuantity,
    totalPrice,
    isInCart,
    addToast,
    removeToast
  ]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
