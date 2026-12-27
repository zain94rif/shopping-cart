import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { products as initialProducts } from '../data/products';
import { ProductContext } from './contexts';

const loadFromStorage = (key, defaultValue) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch {
    return defaultValue;
  }
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(() => loadFromStorage('sc_products', initialProducts));

  useEffect(() => {
    localStorage.setItem('sc_products', JSON.stringify(products));
  }, [products]);

  const addProduct = useCallback((productData) => {
    const newProduct = {
      id: Date.now(),
      ...productData,
      price: Number(productData.price),
      stock: Number(productData.stock),
      rating: 5.0,
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  }, []);

  const updateProduct = useCallback((id, updates) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              ...updates,
              price: updates.price !== undefined ? Number(updates.price) : p.price,
              stock: updates.stock !== undefined ? Number(updates.stock) : p.stock,
            }
          : p
      )
    );
  }, []);

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const decrementStock = useCallback((cartItems) => {
    setProducts((prev) =>
      prev.map((p) => {
        const bought = cartItems.find((item) => item.product.id === p.id);
        if (!bought) return p;
        return { ...p, stock: Math.max(0, p.stock - bought.quantity) };
      })
    );
  }, []);

  const restoreStock = useCallback((orderItems) => {
    setProducts((prev) =>
      prev.map((p) => {
        const item = orderItems.find((i) => i.productId === p.id);
        if (!item) return p;
        return { ...p, stock: p.stock + item.quantity };
      })
    );
  }, []);

  const getProductById = useCallback(
    (id) => products.find((p) => p.id === Number(id)),
    [products]
  );

  const value = useMemo(
    () => ({
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      decrementStock,
      restoreStock,
      getProductById,
    }),
    [products, addProduct, updateProduct, deleteProduct, decrementStock, restoreStock, getProductById]
  );

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
};
