import { motion } from 'framer-motion';

export function Section({ eyebrow, title, subtitle, children, className = '', id }) {
  return (
    <section id={id} className={`py-20 sm:py-24 ${className}`}>
      <div className="aurelia-container">
        {(eyebrow || title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="mb-10 max-w-3xl"
          >
            {eyebrow ? <p className="mb-4 text-xs font-semibold uppercase tracking-[0.34em] text-gold">{eyebrow}</p> : null}
            {title ? (
              <h2 className="font-display text-4xl leading-tight text-ink dark:text-white sm:text-5xl">{title}</h2>
            ) : null}
            {subtitle ? <p className="mt-5 text-base leading-8 text-ink/64 dark:text-white/68 sm:text-lg">{subtitle}</p> : null}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
