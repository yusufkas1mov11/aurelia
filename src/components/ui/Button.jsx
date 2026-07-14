import { motion } from 'framer-motion';
import { forwardRef } from 'react';
import { Link } from 'react-router-dom';

const variants = {
  primary: 'bg-ink text-white hover:bg-gold hover:text-ink dark:bg-white dark:text-ink dark:hover:bg-gold',
  secondary:
    'border border-ink/15 bg-white/70 text-ink hover:border-gold hover:text-ink dark:border-white/15 dark:bg-white/8 dark:text-white dark:hover:border-gold',
  ghost: 'text-ink hover:bg-ink/5 dark:text-white dark:hover:bg-white/10',
  gold: 'bg-gold text-ink hover:bg-ink hover:text-white dark:hover:bg-white dark:hover:text-ink',
};

const sizes = {
  sm: 'h-10 px-4 text-xs',
  md: 'h-12 px-6 text-sm',
  lg: 'h-14 px-8 text-sm',
};

export const Button = forwardRef(function Button(
  { children, variant = 'primary', size = 'md', className = '', to, icon: Icon, ...props },
  ref,
) {
  const classNames = `inline-flex items-center justify-center gap-2 rounded-md font-semibold uppercase tracking-[0.18em] transition ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {Icon ? <Icon aria-hidden="true" className="text-base" /> : null}
      <span>{children}</span>
    </>
  );

  if (to) {
    return (
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
        <Link ref={ref} to={to} className={classNames} {...props}>
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button ref={ref} type="button" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className={classNames} {...props}>
      {content}
    </motion.button>
  );
});
