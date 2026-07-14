import { memo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingBag } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { formatPrice } from '../../utils/formatters';
import { Rating } from '../ui/Rating';

function ProductCardComponent({ product, priority = false }) {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(product.id);

  const handleCart = useCallback(
    (event) => {
      event.preventDefault();
      addToCart(product);
    },
    [addToCart, product],
  );

  const handleFavorite = useCallback(
    (event) => {
      event.preventDefault();
      toggleFavorite(product);
    },
    [product, toggleFavorite],
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="group relative overflow-hidden rounded-md border border-ink/10 bg-white shadow-sm transition-shadow hover:shadow-aurelia dark:border-white/10 dark:bg-white/5"
    >
      <Link to={`/fragrance/${product.slug}`} aria-label={`View ${product.name}`}>
        <div className="product-zoom relative aspect-[4/5] bg-cream dark:bg-ink">
          <img
            src={product.image}
            alt={`${product.brand} ${product.name} perfume bottle`}
            loading={priority ? 'eager' : 'lazy'}
            className="h-full w-full object-cover"
          />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {product.isNew ? <span className="rounded-full bg-white/88 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">New</span> : null}
            {product.isBestSeller ? (
              <span className="rounded-full bg-ink px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">Best Seller</span>
            ) : null}
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-gold">{product.brand}</p>
              <h3 className="mt-2 font-display text-2xl text-ink dark:text-white">{product.name}</h3>
            </div>
            <p className="whitespace-nowrap text-sm font-semibold text-ink dark:text-white">
              {formatPrice(product.price, product.currency)}
            </p>
          </div>
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-ink/62 dark:text-white/64">{product.description}</p>
          <div className="mt-5 flex items-center justify-between gap-3">
            <Rating value={product.rating} count={product.reviews} compact />
            <span className="text-xs uppercase tracking-[0.18em] text-ink/46 dark:text-white/46">{product.family}</span>
          </div>
        </div>
      </Link>
      <div className="absolute right-4 top-4 flex gap-2">
        <button
          type="button"
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          onClick={handleFavorite}
          className="grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink shadow-sm transition hover:text-gold"
        >
          <FiHeart className={favorite ? 'fill-gold text-gold' : ''} />
        </button>
        <button
          type="button"
          aria-label="Add to cart"
          onClick={handleCart}
          className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white shadow-sm transition hover:bg-gold hover:text-ink"
        >
          <FiShoppingBag />
        </button>
      </div>
    </motion.article>
  );
}

export const ProductCard = memo(ProductCardComponent);
