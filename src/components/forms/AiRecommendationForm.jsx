import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCpu } from 'react-icons/fi';
import { fragrances } from '../../data/fragrances';
import { ProductCard } from '../cards/ProductCard';
import { Button } from '../ui/Button';

const preferences = {
  mood: ['Elegant', 'Fresh', 'Warm', 'Bold'],
  family: ['Floral', 'Woody', 'Amber', 'Citrus', 'Aquatic', 'Musky', 'Spicy'],
  season: ['Spring', 'Summer', 'Autumn', 'Winter', 'All Season'],
  occasion: ['Day', 'Evening', 'Office', 'Black Tie', 'Travel', 'Date Night'],
};

const initialForm = {
  mood: 'Elegant',
  family: 'Amber',
  season: 'Winter',
  occasion: 'Evening',
};

export function AiRecommendationForm() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const recommendation = useMemo(() => {
    const moodMap = {
      Elegant: ['Floral', 'Musky'],
      Fresh: ['Citrus', 'Aquatic'],
      Warm: ['Amber', 'Woody'],
      Bold: ['Spicy', 'Amber'],
    };

    return [...fragrances]
      .map((product) => {
        const score =
          (product.family === form.family ? 5 : 0) +
          (product.season === form.season || product.season === 'All Season' ? 3 : 0) +
          (product.occasion === form.occasion ? 3 : 0) +
          (moodMap[form.mood].includes(product.family) ? 2 : 0) +
          product.rating;
        return { product, score };
      })
      .sort((a, b) => b.score - a.score)[0].product;
  }, [form]);

  return (
    <div className="grid gap-8 rounded-md border border-ink/10 bg-white p-6 shadow-aurelia dark:border-white/10 dark:bg-white/5 lg:grid-cols-[0.95fr_1.05fr]">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
        className="grid content-start gap-5"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-gold text-ink">
            <FiCpu />
          </span>
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-gold">AI Fragrance Recommendation</p>
            <h3 className="mt-1 font-display text-3xl text-ink dark:text-white">Private scent advisor</h3>
          </div>
        </div>
        <p className="text-sm leading-7 text-ink/62 dark:text-white/66">
          Select your mood, season, and occasion. A local scoring model recommends the closest fragrance instantly.
        </p>
        {Object.entries(preferences).map(([name, options]) => (
          <label key={name} className="grid gap-2 text-sm font-medium capitalize text-ink dark:text-white">
            {name}
            <select
              value={form[name]}
              onChange={(event) => setForm((current) => ({ ...current, [name]: event.target.value }))}
              className="h-12 rounded-md border border-ink/12 bg-white px-4 text-ink outline-none transition focus:border-gold dark:border-white/12 dark:bg-ink dark:text-white"
            >
              {options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        ))}
        <Button type="submit" variant="gold">
          Reveal Match
        </Button>
      </form>
      <motion.div
        key={submitted ? recommendation.id : 'empty'}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="min-w-0"
      >
        {submitted ? (
          <ProductCard product={recommendation} priority />
        ) : (
          <div className="flex h-full min-h-[420px] flex-col justify-center rounded-md bg-cream p-8 text-center dark:bg-white/5">
            <p className="font-display text-4xl text-ink dark:text-white">Your match will appear here</p>
            <p className="mt-4 text-sm leading-7 text-ink/62 dark:text-white/66">
              The recommendation engine compares fragrance family, season, occasion, mood, rating, and popularity.
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
