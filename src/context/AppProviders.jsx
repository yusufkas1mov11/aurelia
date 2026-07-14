import { CartProvider } from './CartContext.jsx';
import { FavoritesProvider } from './FavoritesContext.jsx';
import { ThemeProvider } from './ThemeContext.jsx';
import { ToastProvider } from './ToastContext.jsx';
import { ViewedProvider } from './ViewedContext.jsx';

export function AppProviders({ children }) {
  return (
    <ToastProvider>
      <ThemeProvider>
        <FavoritesProvider>
          <CartProvider>
            <ViewedProvider>{children}</ViewedProvider>
          </CartProvider>
        </FavoritesProvider>
      </ThemeProvider>
    </ToastProvider>
  );
}
