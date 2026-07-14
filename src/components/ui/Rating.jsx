import { FiStar } from 'react-icons/fi';

export function Rating({ value, count, compact = false }) {
  return (
    <div className="flex items-center gap-2" aria-label={`Rating ${value} out of 5`}>
      <div className="flex text-gold">
        {Array.from({ length: 5 }).map((_, index) => (
          <FiStar key={index} className={index + 1 <= Math.round(value) ? 'fill-current' : 'opacity-30'} aria-hidden="true" />
        ))}
      </div>
      <span className={`${compact ? 'text-xs' : 'text-sm'} text-ink/62 dark:text-white/64`}>
        {value.toFixed(1)}
        {count ? ` (${count})` : ''}
      </span>
    </div>
  );
}
