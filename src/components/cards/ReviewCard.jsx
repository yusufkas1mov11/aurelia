import { motion } from 'framer-motion';
import { Rating } from '../ui/Rating';

export function ReviewCard({ review }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-md border border-ink/10 bg-white p-7 dark:border-white/10 dark:bg-white/5"
    >
      <Rating value={review.rating} compact />
      <p className="mt-5 text-lg leading-8 text-ink/74 dark:text-white/76">“{review.quote}”</p>
      <div className="mt-7">
        <p className="font-semibold text-ink dark:text-white">{review.name}</p>
        <p className="mt-1 text-xs uppercase tracking-[0.22em] text-gold">{review.role}</p>
      </div>
    </motion.article>
  );
}
