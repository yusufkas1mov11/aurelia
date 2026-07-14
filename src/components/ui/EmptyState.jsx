import { FiSearch } from 'react-icons/fi';
import { Button } from './Button';

export function EmptyState({ title, message, actionLabel, actionTo, icon: Icon = FiSearch }) {
  return (
    <div className="flex min-h-[340px] flex-col items-center justify-center rounded-md border border-dashed border-ink/16 bg-cream/60 px-6 text-center dark:border-white/14 dark:bg-white/5">
      <span className="mb-5 rounded-full border border-gold/40 p-4 text-2xl text-gold">
        <Icon aria-hidden="true" />
      </span>
      <h2 className="font-display text-3xl text-ink dark:text-white">{title}</h2>
      <p className="mt-3 max-w-md text-sm leading-7 text-ink/62 dark:text-white/66">{message}</p>
      {actionLabel && actionTo ? (
        <Button to={actionTo} variant="gold" className="mt-7">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
