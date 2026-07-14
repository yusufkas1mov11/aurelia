import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { FiHeart, FiMenu, FiMoon, FiSearch, FiShoppingBag, FiSun, FiUser, FiX } from 'react-icons/fi';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import logoDark from '../../assets/logo/aurelia-logo-dark.svg';
import logoLight from '../../assets/logo/aurelia-logo-light.svg';
import { NAV_ITEMS, ROUTES } from '../../constants/routes';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { useTheme } from '../../context/ThemeContext';
import { fragrances } from '../../data/fragrances';
import { useDebounce } from '../../hooks/useDebounce';
import { normalizeText } from '../../utils/formatters';

function IconLink({ to, label, icon: Icon, count }) {
  return (
    <Link
      to={to}
      aria-label={label}
      className="relative grid h-11 w-11 place-items-center rounded-full text-ink transition hover:bg-ink/5 hover:text-gold dark:text-white dark:hover:bg-white/10"
    >
      <Icon aria-hidden="true" />
      {count ? (
        <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-semibold text-ink">
          {count}
        </span>
      ) : null}
    </Link>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const debouncedQuery = useDebounce(query, 100);
  const { count } = useCart();
  const { favoriteIds } = useFavorites();
  const { theme, toggleTheme } = useTheme();
  const transparent = location.pathname === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const results = useMemo(() => {
    const normalized = normalizeText(debouncedQuery);
    if (!normalized) return fragrances.slice(0, 4);
    return fragrances
      .filter((product) => normalizeText(`${product.name} ${product.brand} ${product.family}`).includes(normalized))
      .slice(0, 6);
  }, [debouncedQuery]);

  const openResult = (slug) => {
    navigate(`/fragrance/${slug}`);
    setSearchOpen(false);
    setQuery('');
  };

  const headerClass = transparent
    ? 'border-transparent bg-transparent text-white'
    : 'border-ink/8 bg-white/82 text-ink shadow-sm backdrop-blur-2xl dark:border-white/8 dark:bg-ink/82 dark:text-white';

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${headerClass}`}>
        <div className="aurelia-container flex h-20 items-center justify-between gap-4">
          <Link to={ROUTES.home} className="flex items-center" aria-label="AURÉLIA home">
            <img src={transparent ? logoLight : logoDark} alt="AURÉLIA" className="h-10 w-auto" />
          </Link>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-xs font-semibold uppercase tracking-[0.22em] transition hover:text-gold ${
                    isActive ? 'text-gold' : transparent ? 'text-white/82' : 'text-ink/72 dark:text-white/72'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Open search"
              onClick={() => setSearchOpen(true)}
              className={`grid h-11 w-11 place-items-center rounded-full transition hover:bg-gold/16 hover:text-gold ${
                transparent ? 'text-white' : 'text-ink dark:text-white'
              }`}
            >
              <FiSearch />
            </button>
            <button
              type="button"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              onClick={toggleTheme}
              className={`grid h-11 w-11 place-items-center rounded-full transition hover:bg-gold/16 hover:text-gold ${
                transparent ? 'text-white' : 'text-ink dark:text-white'
              }`}
            >
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </button>
            <div className="hidden sm:flex">
              <IconLink to={ROUTES.favorites} label="Favorites" icon={FiHeart} count={favoriteIds.length} />
              <IconLink to="/profile" label="Profile" icon={FiUser} />
              <IconLink to={ROUTES.cart} label="Cart" icon={FiShoppingBag} count={count} />
            </div>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${transparent ? 'text-white' : 'text-ink dark:text-white'}`}
            >
              <FiMenu />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {searchOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-ink/40 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Search fragrances"
          >
            <motion.div
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              className="mx-auto mt-20 max-w-2xl rounded-md bg-white p-4 shadow-aurelia dark:bg-ink"
            >
              <div className="flex items-center gap-3 border-b border-ink/10 pb-3 dark:border-white/10">
                <FiSearch className="text-gold" />
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by fragrance, brand, family, note"
                  className="h-12 min-w-0 flex-1 bg-transparent text-lg text-ink outline-none placeholder:text-ink/38 dark:text-white dark:placeholder:text-white/40"
                />
                <button type="button" aria-label="Close search" onClick={() => setSearchOpen(false)} className="rounded-full p-2 hover:bg-ink/5 dark:hover:bg-white/10">
                  <FiX />
                </button>
              </div>
              <div className="mt-3 grid gap-2">
                {results.length ? (
                  results.map((product) => (
                    <button
                      type="button"
                      key={product.id}
                      onClick={() => openResult(product.slug)}
                      className="flex items-center gap-4 rounded-md p-3 text-left transition hover:bg-cream dark:hover:bg-white/8"
                    >
                      <img src={product.image} alt="" className="h-16 w-14 rounded-md object-cover" />
                      <span className="min-w-0">
                        <span className="block font-display text-xl text-ink dark:text-white">{product.name}</span>
                        <span className="mt-1 block text-xs uppercase tracking-[0.2em] text-gold">{product.brand}</span>
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="p-6 text-center text-sm text-ink/60 dark:text-white/60">No fragrances found.</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen ? (
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: 'easeOut' }}
            className="fixed inset-y-0 right-0 z-[85] w-full max-w-sm bg-white p-6 shadow-aurelia dark:bg-ink"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between">
              <img src={logoDark} alt="AURÉLIA" className="h-10" />
              <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="rounded-full p-3 hover:bg-ink/5 dark:hover:bg-white/10">
                <FiX />
              </button>
            </div>
            <nav className="mt-12 grid gap-3">
              {NAV_ITEMS.map((item) => (
                <NavLink key={item.to} to={item.to} className="rounded-md px-4 py-4 font-display text-3xl text-ink transition hover:bg-cream dark:text-white dark:hover:bg-white/8">
                  {item.label}
                </NavLink>
              ))}
              <NavLink to={ROUTES.favorites} className="rounded-md px-4 py-4 font-display text-3xl text-ink transition hover:bg-cream dark:text-white dark:hover:bg-white/8">
                Favorites
              </NavLink>
              <NavLink to={ROUTES.cart} className="rounded-md px-4 py-4 font-display text-3xl text-ink transition hover:bg-cream dark:text-white dark:hover:bg-white/8">
                Cart
              </NavLink>
            </nav>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  );
}
