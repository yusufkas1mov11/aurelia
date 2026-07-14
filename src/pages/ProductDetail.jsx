import { useEffect, useMemo, useState } from 'react';
import { FiHeart, FiShoppingBag } from 'react-icons/fi';
import { Link, useParams } from 'react-router-dom';
import { PageTransition } from '../components/common/PageTransition';
import { ProductCard } from '../components/cards/ProductCard';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { Rating } from '../components/ui/Rating';
import { Section } from '../components/ui/Section';
import { Seo } from '../components/ui/Seo';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useViewed } from '../context/ViewedContext';
import { getFragranceBySlug, getRelatedFragrances } from '../data/fragrances';
import { formatPrice } from '../utils/formatters';

function NoteColumn({ title, notes }) {
  return (
    <div className="rounded-md border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/5">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">{title}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {notes.map((note) => (
          <span key={note} className="rounded-full bg-cream px-3 py-1 text-sm text-ink/70 dark:bg-white/10 dark:text-white/74">
            {note}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getFragranceBySlug(slug);
  const [activeImage, setActiveImage] = useState(product?.gallery?.[0]);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addViewed, recentlyViewed } = useViewed();

  useEffect(() => {
    if (product) {
      setActiveImage(product.gallery[0]);
      addViewed(product);
    }
  }, [addViewed, product]);

  const related = useMemo(() => (product ? getRelatedFragrances(product) : []), [product]);

  if (!product) {
    return (
      <PageTransition>
        <section className="pt-32">
          <div className="aurelia-container">
            <EmptyState title="Fragrance not found" message="The perfume you are looking for is no longer in this collection." actionLabel="Open Catalog" actionTo="/catalog" />
          </div>
        </section>
      </PageTransition>
    );
  }

  const favorite = isFavorite(product.id);

  return (
    <PageTransition>
      <Seo title={`${product.name} by ${product.brand} - AURÉLIA`} description={product.description} image={product.image} />
      <section className="bg-cream pb-16 pt-32 dark:bg-black">
        <div className="aurelia-container grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="grid gap-4 lg:grid-cols-[92px_1fr]">
            <div className="order-2 flex gap-3 overflow-auto lg:order-1 lg:flex-col">
              {product.gallery.map((image) => (
                <button
                  key={image}
                  type="button"
                  aria-label="Change product image"
                  onClick={() => setActiveImage(image)}
                  className={`h-24 w-20 shrink-0 overflow-hidden rounded-md border bg-white transition ${
                    activeImage === image ? 'border-gold' : 'border-ink/10 dark:border-white/10'
                  }`}
                >
                  <img src={image} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
            <div className="product-zoom order-1 overflow-hidden rounded-md bg-white shadow-aurelia dark:bg-white/5 lg:order-2">
              <img src={activeImage} alt={`${product.brand} ${product.name} bottle`} className="h-full max-h-[720px] w-full object-cover" />
            </div>
          </div>
          <div className="self-center">
            <Link to={`/brands/${product.brandSlug}`} className="text-xs font-semibold uppercase tracking-[0.3em] text-gold transition hover:text-ink dark:hover:text-white">
              {product.brand}
            </Link>
            <h1 className="mt-4 font-display text-6xl leading-tight text-ink dark:text-white">{product.name}</h1>
            <p className="mt-5 text-lg leading-8 text-ink/68 dark:text-white/70">{product.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Rating value={product.rating} count={product.reviews} />
              <span className="text-2xl font-semibold text-ink dark:text-white">{formatPrice(product.price, product.currency)}</span>
              {product.oldPrice ? <span className="text-sm text-ink/40 line-through dark:text-white/40">{formatPrice(product.oldPrice, product.currency)}</span> : null}
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ['Longevity', product.longevity],
                ['Sillage', product.sillage],
                ['Volume', `${product.volume} ml`],
              ].map(([label, value]) => (
                <div key={label} className="rounded-md border border-ink/10 bg-white p-4 dark:border-white/10 dark:bg-white/5">
                  <p className="text-xs uppercase tracking-[0.22em] text-ink/42 dark:text-white/42">{label}</p>
                  <p className="mt-2 font-semibold text-ink dark:text-white">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <QuantityStepper value={quantity} onChange={setQuantity} />
              <Button icon={FiShoppingBag} variant="gold" onClick={() => addToCart(product, quantity)}>
                Add to Cart
              </Button>
              <Button icon={FiHeart} variant="secondary" onClick={() => toggleFavorite(product)} aria-pressed={favorite}>
                {favorite ? 'Saved' : 'Favorite'}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="aurelia-container grid gap-12 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Story</p>
            <h2 className="mt-4 font-display text-4xl text-ink dark:text-white">The history of the scent</h2>
            <p className="mt-5 text-base leading-8 text-ink/66 dark:text-white/68">{product.story}</p>
          </div>
          <div className="grid gap-4">
            <NoteColumn title="Top Notes" notes={product.topNotes} />
            <NoteColumn title="Heart Notes" notes={product.middleNotes} />
            <NoteColumn title="Base Notes" notes={product.baseNotes} />
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 dark:bg-black">
        <div className="aurelia-container grid gap-6 md:grid-cols-4">
          {[
            ['Season', product.season],
            ['Occasion', product.occasion],
            ['Family', product.family],
            ['Gender', product.gender],
          ].map(([label, value]) => (
            <div key={label} className="rounded-md border border-ink/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
              <p className="text-xs uppercase tracking-[0.24em] text-gold">{label}</p>
              <p className="mt-3 font-display text-3xl text-ink dark:text-white">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <Section eyebrow="Reviews" title="Client impressions" subtitle="A production build would connect this area to verified review data.">
        <div className="grid gap-5 md:grid-cols-3">
          {['Elegant trail, serious longevity, and a beautiful bottle.', 'The drydown is smooth and expensive-feeling.', 'A signature scent that still feels intimate.'].map((quote, index) => (
            <article key={quote} className="rounded-md border border-ink/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
              <Rating value={5 - index * 0.2} compact />
              <p className="mt-4 text-sm leading-7 text-ink/68 dark:text-white/70">“{quote}”</p>
            </article>
          ))}
        </div>
      </Section>

      {related.length ? (
        <Section eyebrow="Similar Products" title="You may also like" className="bg-cream dark:bg-black">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </Section>
      ) : null}

      {recentlyViewed.length > 1 ? (
        <Section eyebrow="Recently Viewed" title="Your recent shelf">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recentlyViewed
              .filter((item) => item.id !== product.id)
              .slice(0, 4)
              .map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
          </div>
        </Section>
      ) : null}
    </PageTransition>
  );
}
