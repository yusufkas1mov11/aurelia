import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export function BrandCard({ brand }) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden rounded-md border border-ink/10 bg-white dark:border-white/10 dark:bg-white/5"
    >
      <Link to={`/brands/${brand.slug}`} aria-label={`View ${brand.name}`}>
        <div className="aspect-[16/10] overflow-hidden bg-cream">
          <img src={brand.image} alt={`${brand.name} collection`} loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
        </div>
        <div className="p-6">
          <p className="text-xs uppercase tracking-[0.24em] text-gold">{brand.origin}</p>
          <h3 className="mt-3 font-display text-3xl text-ink dark:text-white">{brand.name}</h3>
          <p className="mt-3 text-sm leading-7 text-ink/62 dark:text-white/66">{brand.description}</p>
        </div>
      </Link>
    </motion.article>
  );
}
