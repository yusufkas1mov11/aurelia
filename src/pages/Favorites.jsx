import { PageTransition } from '../components/common/PageTransition';
import { ProductCard } from '../components/cards/ProductCard';
import { EmptyState } from '../components/ui/EmptyState';
import { Seo } from '../components/ui/Seo';
import { useFavorites } from '../context/FavoritesContext';

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <PageTransition>
      <Seo title="Favorites - AURÉLIA" description="Your saved luxury fragrances." />
      <section className="bg-cream pb-12 pt-32 dark:bg-black">
        <div className="aurelia-container">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Favorites</p>
          <h1 className="mt-5 font-display text-6xl text-ink dark:text-white">Saved Fragrances</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-ink/62 dark:text-white/66">
            Your private shelf is stored locally in this browser.
          </p>
        </div>
      </section>
      <section className="py-12">
        <div className="aurelia-container">
          {favorites.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {favorites.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <EmptyState title="No favorites yet" message="Save fragrances while browsing and they will appear here." actionLabel="Explore Collection" actionTo="/catalog" />
          )}
        </div>
      </section>
    </PageTransition>
  );
}
