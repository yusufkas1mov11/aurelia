import { FiMinus, FiPlus } from 'react-icons/fi';

export function QuantityStepper({ value, onChange }) {
  return (
    <div className="inline-flex h-11 items-center rounded-md border border-ink/12 bg-white dark:border-white/12 dark:bg-white/5">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(1, value - 1))}
        className="grid h-11 w-11 place-items-center text-ink/70 transition hover:text-gold dark:text-white/70"
      >
        <FiMinus />
      </button>
      <span className="w-10 text-center text-sm font-semibold text-ink dark:text-white" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
        className="grid h-11 w-11 place-items-center text-ink/70 transition hover:text-gold dark:text-white/70"
      >
        <FiPlus />
      </button>
    </div>
  );
}
