import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { PageTransition } from '../components/common/PageTransition';
import { Seo } from '../components/ui/Seo';
import { faqItems } from '../data/faq';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <PageTransition>
      <Seo title="FAQ - AURÉLIA" description="Answers about AURÉLIA fragrance curation, favorites, recommendations, and client care." />
      <section className="bg-cream pb-12 pt-32 dark:bg-black">
        <div className="aurelia-container">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">FAQ</p>
          <h1 className="mt-5 font-display text-6xl text-ink dark:text-white">Questions, clearly answered</h1>
        </div>
      </section>
      <section className="py-12">
        <div className="aurelia-container max-w-4xl">
          <div className="grid gap-4">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <article key={item.question} className="rounded-md border border-ink/10 bg-white dark:border-white/10 dark:bg-white/5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left"
                  >
                    <span className="font-display text-2xl text-ink dark:text-white">{item.question}</span>
                    <FiChevronDown className={`shrink-0 text-gold transition ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen ? <p className="px-6 pb-6 text-base leading-8 text-ink/64 dark:text-white/66">{item.answer}</p> : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
