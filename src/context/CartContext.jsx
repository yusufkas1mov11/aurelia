import { createContext, useCallback, useContext, useMemo } from 'react';
import { fragrances } from '../data/fragrances';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from './ToastContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('aurelia-cart', []);
  const { addToast } = useToast();

  const hydratedItems = useMemo(
    () =>
      items
        .map((item) => {
          const fragrance = fragrances.find((product) => product.id === item.id);
          return fragrance ? { ...fragrance, quantity: item.quantity } : null;
        })
        .filter(Boolean),
    [items],
  );

  const addToCart = useCallback(
    (product, quantity = 1) => {
      setItems((currentItems) => {
        const existing = currentItems.find((item) => item.id === product.id);
        if (existing) {
          return currentItems.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item,
          );
        }
        return [...currentItems, { id: product.id, quantity }];
      });
      addToast({ title: 'Added to cart', message: product.name });
    },
    [addToast, setItems],
  );

  const updateQuantity = useCallback(
    (id, quantity) => {
      setItems((currentItems) =>
        currentItems.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item)),
      );
    },
    [setItems],
  );

  const removeFromCart = useCallback(
    (id) => {
      setItems((currentItems) => currentItems.filter((item) => item.id !== id));
      addToast({ title: 'Removed from cart', type: 'info' });
    },
    [addToast, setItems],
  );

  const clearCart = useCallback(() => setItems([]), [setItems]);

  const total = useMemo(
    () => hydratedItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [hydratedItems],
  );

  const count = useMemo(() => hydratedItems.reduce((sum, item) => sum + item.quantity, 0), [hydratedItems]);

  const value = useMemo(
    () => ({ items: hydratedItems, addToCart, updateQuantity, removeFromCart, clearCart, total, count }),
    [addToCart, clearCart, count, hydratedItems, removeFromCart, total, updateQuantity],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
