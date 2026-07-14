import { createContext, useCallback, useContext, useMemo } from 'react';
import { fragrances } from '../data/fragrances';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from './ToastContext';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useLocalStorage('aurelia-favorites', []);
  const { addToast } = useToast();

  const favorites = useMemo(
    () => favoriteIds.map((id) => fragrances.find((product) => product.id === id)).filter(Boolean),
    [favoriteIds],
  );

  const isFavorite = useCallback((id) => favoriteIds.includes(id), [favoriteIds]);

  const toggleFavorite = useCallback(
    (product) => {
      setFavoriteIds((currentIds) => {
        const exists = currentIds.includes(product.id);
        addToast({
          title: exists ? 'Removed from favorites' : 'Saved to favorites',
          message: product.name,
          type: exists ? 'info' : 'success',
        });
        return exists ? currentIds.filter((id) => id !== product.id) : [...currentIds, product.id];
      });
    },
    [addToast, setFavoriteIds],
  );

  const value = useMemo(
    () => ({ favoriteIds, favorites, isFavorite, toggleFavorite }),
    [favoriteIds, favorites, isFavorite, toggleFavorite],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
}
