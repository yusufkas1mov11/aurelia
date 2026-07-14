import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import { PageTransition } from '../components/common/PageTransition';
import { ContactForm } from '../components/forms/ContactForm';
import { Seo } from '../components/ui/Seo';

export default function Contact() {
  return (
    <PageTransition>
      <Seo title="Contact - AURÉLIA" description="Contact the AURÉLIA fragrance concierge." />
      <section className="bg-cream pb-12 pt-32 dark:bg-black">
        <div className="aurelia-container">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Contact</p>
          <h1 className="mt-5 font-display text-6xl text-ink dark:text-white">Fragrance Concierge</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-ink/62 dark:text-white/66">
            Speak with a private advisor about gifting, discovery sets, refills, or building a personal fragrance wardrobe.
          </p>
        </div>
      </section>
      <section className="py-12">
        <div className="aurelia-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid content-start gap-4">
            {[
              [FiMapPin, 'Boutique', '18 Rue Saint-Honoré, Paris'],
              [FiPhone, 'Phone', '+1 212 555 0128'],
              [FiMail, 'Email', 'concierge@aurelia.paris'],
            ].map(([Icon, label, value]) => (
              <div key={label} className="flex gap-4 rounded-md border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/5">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gold text-ink"><Icon /></span>
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-gold">{label}</p>
                  <p className="mt-2 text-ink dark:text-white">{value}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-md border border-ink/10 bg-white p-6 shadow-aurelia dark:border-white/10 dark:bg-white/5">
            <ContactForm />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
