import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';
import heroBottle from '../../assets/images/hero-bottle.svg';
import { ROUTES } from '../../constants/routes';
import { Button } from '../ui/Button';

const particles = Array.from({ length: 26 }, (_, index) => ({
  id: index,
  left: `${8 + ((index * 37) % 84)}%`,
  top: `${12 + ((index * 23) % 68)}%`,
  delay: (index % 8) * 0.22,
  size: 2 + (index % 3),
}));

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 170]);
  const opacity = useTransform(scrollY, [0, 620], [1, 0.35]);

  return (
    <section className="relative min-h-screen overflow-hidden bg-ink text-white" aria-label="AURÉLIA hero">
      <motion.img
        src={heroBottle}
        alt="AURÉLIA luxury perfume bottle"
        style={{ y, opacity }}
        className="absolute inset-0 h-[112%] w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/58 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/18" />
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-gold"
          style={{ left: particle.left, top: particle.top, width: particle.size, height: particle.size }}
          animate={{ y: [0, -16, 0], opacity: [0.18, 0.86, 0.18], scale: [1, 1.5, 1] }}
          transition={{ duration: 4.8, delay: particle.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      <div className="aurelia-container relative z-10 flex min-h-screen items-center pb-20 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.42em] text-gold">The Art of Fragrance</p>
          <h1 className="font-display text-6xl leading-none text-white sm:text-7xl lg:text-8xl">AURÉLIA</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/74 sm:text-xl">
            A modern digital boutique for niche and luxury perfumes, curated with the precision of a private atelier.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button to={ROUTES.catalog} variant="gold" size="lg">
              Explore Collection
            </Button>
            <Button to="/brands/aurelia" variant="secondary" size="lg" className="border-white/24 bg-white/10 text-white hover:bg-white hover:text-ink">
              Discover House
            </Button>
          </div>
        </motion.div>
      </div>
      <motion.a
        href="#featured"
        aria-label="Scroll to featured fragrances"
        className="absolute bottom-8 left-1/2 z-10 grid -translate-x-1/2 place-items-center gap-2 text-xs uppercase tracking-[0.24em] text-white/72"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span>Scroll</span>
        <FiArrowDown />
      </motion.a>
    </section>
  );
}
