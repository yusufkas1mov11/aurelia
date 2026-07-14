import { NewsletterForm } from '../forms/NewsletterForm';

export function Newsletter() {
  return (
    <section className="py-20 sm:py-24">
      <div className="aurelia-container">
        <div className="rounded-md bg-ink p-8 text-white sm:p-12 lg:p-16">
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Newsletter</p>
              <h2 className="mt-5 max-w-2xl font-display text-5xl leading-tight">Receive the private fragrance edit</h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-white/68">
                Seasonal launches, limited collections, expert notes, and quiet discoveries.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </div>
    </section>
  );
}
