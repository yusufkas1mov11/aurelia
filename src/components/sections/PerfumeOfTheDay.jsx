import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/formatters';
import { Rating } from '../ui/Rating';

export function PerfumeOfTheDay({ product }) {
  return (
    <section className="py-20 sm:py-24">
      <div className="aurelia-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid overflow-hidden rounded-md border border-ink/10 bg-cream dark:border-white/10 dark:bg-white/5 lg:grid-cols-[0.92fr_1.08fr]"
        >
          <div className="min-h-[420px] bg-white dark:bg-ink">
            <img src={product.image} alt={`${product.name} perfume bottle`} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Perfume of the Day</p>
            <h2 className="mt-5 font-display text-5xl text-ink dark:text-white">{product.name}</h2>
            <p className="mt-2 text-sm uppercase tracking-[0.24em] text-ink/46 dark:text-white/46">{product.brand}</p>
            <p className="mt-6 text-base leading-8 text-ink/66 dark:text-white/68">{product.story}</p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Rating value={product.rating} count={product.reviews} />
              <span className="text-lg font-semibold text-ink dark:text-white">{formatPrice(product.price, product.currency)}</span>
            </div>
            <Link to={`/fragrance/${product.slug}`} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-gold transition hover:text-ink dark:hover:text-white">
              Explore scent <FiArrowRight />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
