import { useCallback, useEffect, useMemo, useState } from 'react';
import { FiSliders, FiX } from 'react-icons/fi';
import { PageTransition } from '../components/common/PageTransition';
import { ProductCard } from '../components/cards/ProductCard';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { ProductSkeletonGrid } from '../components/ui/Skeleton';
import { Seo } from '../components/ui/Seo';
import { brands } from '../data/brands';
import { fragranceFamilies, genders, occasions, seasons, volumes } from '../data/fragrances';
import { getFragrances } from '../services/api';
import { filterFragrances, sortFragrances } from '../utils/filterFragrances';

const allNotes = ['Saffron', 'Bergamot', 'Rose Absolute', 'Oud', 'Sandalwood', 'Neroli', 'Sea Salt', 'Amber', 'Musk'];

const initialFilters = {
  query: '',
  brand: '',
  gender: '',
  family: '',
  season: '',
  occasion: '',
  volume: '',
  rating: '',
  price: [150, 420],
  topNote: '',
  middleNote: '',
  baseNote: '',
  note: '',
};

function SelectFilter({ label, value, onChange, options }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink dark:text-white">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 rounded-md border border-ink/12 bg-white px-3 text-sm text-ink outline-none transition focus:border-gold dark:border-white/12 dark:bg-ink dark:text-white"
      >
        <option value="">All</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [sortBy, setSortBy] = useState('popular');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    let mounted = true;
    getFragrances()
      .then((items) => {
        if (mounted) {
          setProducts(items);
          setError('');
        }
      })
      .catch(() => {
        if (mounted) setError('The collection could not be loaded. Please try again.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const updateFilter = useCallback((name, value) => {
    setFilters((current) => ({ ...current, [name]: value }));
  }, []);

  const filteredProducts = useMemo(() => {
    return sortFragrances(filterFragrances(products, filters), sortBy);
  }, [filters, products, sortBy]);

  const clearFilters = () => setFilters(initialFilters);

  const filterPanel = (
    <div className="grid gap-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Filter</h2>
        <button type="button" onClick={clearFilters} className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/52 transition hover:text-gold dark:text-white/56">
          Reset
        </button>
      </div>
      <SelectFilter label="Brand" value={filters.brand} onChange={(value) => updateFilter('brand', value)} options={brands.map((brand) => brand.name)} />
      <SelectFilter label="Gender" value={filters.gender} onChange={(value) => updateFilter('gender', value)} options={genders} />
      <SelectFilter label="Family" value={filters.family} onChange={(value) => updateFilter('family', value)} options={fragranceFamilies} />
      <div className="grid grid-cols-2 gap-3">
        <label className="grid gap-2 text-sm font-medium text-ink dark:text-white">
          Min price
          <input
            type="number"
            min="0"
            value={filters.price[0]}
            onChange={(event) => updateFilter('price', [Number(event.target.value), filters.price[1]])}
            className="h-11 rounded-md border border-ink/12 bg-white px-3 outline-none focus:border-gold dark:border-white/12 dark:bg-ink"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink dark:text-white">
          Max price
          <input
            type="number"
            min="0"
            value={filters.price[1]}
            onChange={(event) => updateFilter('price', [filters.price[0], Number(event.target.value)])}
            className="h-11 rounded-md border border-ink/12 bg-white px-3 outline-none focus:border-gold dark:border-white/12 dark:bg-ink"
          />
        </label>
      </div>
      <SelectFilter label="Volume" value={filters.volume} onChange={(value) => updateFilter('volume', value)} options={volumes} />
      <SelectFilter label="Season" value={filters.season} onChange={(value) => updateFilter('season', value)} options={seasons} />
      <SelectFilter label="Occasion" value={filters.occasion} onChange={(value) => updateFilter('occasion', value)} options={occasions} />
      <SelectFilter label="Top notes" value={filters.topNote} onChange={(value) => updateFilter('topNote', value)} options={allNotes} />
      <SelectFilter label="Heart notes" value={filters.middleNote} onChange={(value) => updateFilter('middleNote', value)} options={allNotes} />
      <SelectFilter label="Base notes" value={filters.baseNote} onChange={(value) => updateFilter('baseNote', value)} options={allNotes} />
      <SelectFilter label="Rating" value={filters.rating} onChange={(value) => updateFilter('rating', value)} options={[4.5, 4.7, 4.8, 4.9]} />
    </div>
  );

  return (
    <PageTransition>
      <Seo title="AURÉLIA Collection - Luxury Perfume Catalog" description="Browse niche and luxury fragrances with instant filtering by brand, notes, family, season, price, and occasion." />
      <section className="bg-cream pb-12 pt-32 dark:bg-black">
        <div className="aurelia-container">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Catalog</p>
          <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_0.64fr] lg:items-end">
            <div>
              <h1 className="font-display text-6xl leading-tight text-ink dark:text-white">Fragrance Collection</h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-ink/62 dark:text-white/66">
                Search and filter instantly across brands, notes, price, season, occasion, longevity, and popularity.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <label className="sr-only" htmlFor="catalog-search">Search catalog</label>
              <input
                id="catalog-search"
                value={filters.query}
                onChange={(event) => updateFilter('query', event.target.value)}
                placeholder="Search fragrances, notes, brands"
                className="h-14 rounded-md border border-ink/12 bg-white px-5 text-ink outline-none transition placeholder:text-ink/40 focus:border-gold dark:border-white/12 dark:bg-white/8 dark:text-white"
              />
              <Button variant="secondary" icon={FiSliders} className="lg:hidden" onClick={() => setFiltersOpen(true)}>
                Filter
              </Button>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12">
        <div className="aurelia-container grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="sticky top-28 hidden self-start rounded-md border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/5 lg:block">
            {filterPanel}
          </aside>
          <div>
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ink/58 dark:text-white/60">{filteredProducts.length} fragrances</p>
              <label className="flex items-center gap-3 text-sm text-ink/62 dark:text-white/64">
                Sort
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="h-11 rounded-md border border-ink/12 bg-white px-3 text-ink outline-none focus:border-gold dark:border-white/12 dark:bg-ink dark:text-white"
                >
                  <option value="popular">Popularity</option>
                  <option value="rating">Rating</option>
                  <option value="new">New Arrivals</option>
                  <option value="price-asc">Price Low to High</option>
                  <option value="price-desc">Price High to Low</option>
                </select>
              </label>
            </div>
            {loading ? <ProductSkeletonGrid count={6} /> : null}
            {error ? <EmptyState title="Collection unavailable" message={error} actionLabel="Refresh" actionTo="/catalog" /> : null}
            {!loading && !error && filteredProducts.length ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : null}
            {!loading && !error && !filteredProducts.length ? (
              <EmptyState title="No fragrances found" message="Adjust your filters or search another note, house, season, or occasion." />
            ) : null}
          </div>
        </div>
      </section>
      {filtersOpen ? (
        <div className="fixed inset-0 z-[80] bg-ink/45 p-4 backdrop-blur lg:hidden" role="dialog" aria-modal="true" aria-label="Catalog filters">
          <div className="ml-auto h-full max-w-sm overflow-auto rounded-md bg-white p-5 dark:bg-ink">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-display text-3xl text-ink dark:text-white">Filters</span>
              <button type="button" aria-label="Close filters" onClick={() => setFiltersOpen(false)} className="rounded-full p-2 hover:bg-ink/5 dark:hover:bg-white/10">
                <FiX />
              </button>
            </div>
            {filterPanel}
          </div>
        </div>
      ) : null}
    </PageTransition>
  );
}
