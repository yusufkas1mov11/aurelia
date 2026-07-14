import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Loader } from './components/common/Loader';
import { Layout } from './components/layout/Layout';
import { ROUTES } from './constants/routes';

const Home = lazy(() => import('./pages/Home'));
const Catalog = lazy(() => import('./pages/Catalog'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Brand = lazy(() => import('./pages/Brand'));
const Favorites = lazy(() => import('./pages/Favorites'));
const Cart = lazy(() => import('./pages/Cart'));
const Compare = lazy(() => import('./pages/Compare'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Contact = lazy(() => import('./pages/Contact'));
const Profile = lazy(() => import('./pages/Profile'));
const Legal = lazy(() => import('./pages/Legal'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  const location = useLocation();

  return (
    <Suspense fallback={<Loader />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path={ROUTES.catalog.slice(1)} element={<Catalog />} />
            <Route path="fragrance/:slug" element={<ProductDetail />} />
            <Route path="brands" element={<Navigate to="/brands/aurelia" replace />} />
            <Route path="brands/:slug" element={<Brand />} />
            <Route path={ROUTES.favorites.slice(1)} element={<Favorites />} />
            <Route path={ROUTES.cart.slice(1)} element={<Cart />} />
            <Route path={ROUTES.compare.slice(1)} element={<Compare />} />
            <Route path={ROUTES.faq.slice(1)} element={<FAQ />} />
            <Route path={ROUTES.contact.slice(1)} element={<Contact />} />
            <Route path="profile" element={<Profile />} />
            <Route path="privacy" element={<Legal type="privacy" />} />
            <Route path="terms" element={<Legal type="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}
