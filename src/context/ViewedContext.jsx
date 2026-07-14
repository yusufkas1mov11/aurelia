import { createContext, useCallback, useContext, useMemo } from 'react';
import { fragrances } from '../data/fragrances';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ViewedContext = createContext(null);

export function ViewedProvider({ children }) {
  const [viewedIds, setViewedIds] = useLocalStorage('aurelia-viewed', []);

  const addViewed = useCallback(
    (product) => {
      setViewedIds((currentIds) => [product.id, ...currentIds.filter((id) => id !== product.id)].slice(0, 8));
    },
    [setViewedIds],
  );

  const recentlyViewed = useMemo(
    () => viewedIds.map((id) => fragrances.find((product) => product.id === id)).filter(Boolean),
    [viewedIds],
  );

  const value = useMemo(() => ({ recentlyViewed, addViewed }), [addViewed, recentlyViewed]);

  return <ViewedContext.Provider value={value}>{children}</ViewedContext.Provider>;
}

export function useViewed() {
  const context = useContext(ViewedContext);
  if (!context) {
    throw new Error('useViewed must be used within ViewedProvider');
  }
  return context;
}
