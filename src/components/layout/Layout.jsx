import { Outlet } from 'react-router-dom';
import { useScrollToTop } from '../../hooks/useScrollToTop';
import { ScrollToTopButton } from '../common/ScrollToTopButton';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout() {
  useScrollToTop();

  return (
    <div id="top" className="min-h-screen bg-white text-ink dark:bg-ink dark:text-white">
      <Header />
      <Outlet />
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
