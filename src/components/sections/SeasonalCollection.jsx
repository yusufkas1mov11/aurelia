import { motion } from 'framer-motion';
import seasonalImage from '../../assets/images/seasonal-collection.svg';
import { ROUTES } from '../../constants/routes';
import { Button } from '../ui/Button';

export function SeasonalCollection() {
  return (
    <section className="bg-ink py-20 text-white sm:py-24">
      <div className="aurelia-container grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Seasonal Collection</p>
          <h2 className="mt-5 font-display text-5xl leading-tight text-white">A wardrobe for shifting light</h2>
          <p className="mt-5 text-base leading-8 text-white/68">
            Rose, amber, and oud edited into a seasonal ritual: airy for day, warm for dusk, and magnetic after dark.
          </p>
          <Button to={ROUTES.catalog} variant="gold" className="mt-8">
            Shop Seasonal Edit
          </Button>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="overflow-hidden rounded-md border border-white/10"
        >
          <img src={seasonalImage} alt="AURÉLIA seasonal perfume collection" loading="lazy" className="h-full w-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
}
