import { PageTransition } from '../components/common/PageTransition';
import { Seo } from '../components/ui/Seo';

export default function Legal({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Use';

  return (
    <PageTransition>
      <Seo title={`${title} - AURÉLIA`} description={`${title} for the AURÉLIA boutique demo.`} />
      <section className="bg-cream pb-12 pt-32 dark:bg-black">
        <div className="aurelia-container">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Client Care</p>
          <h1 className="mt-5 font-display text-6xl text-ink dark:text-white">{title}</h1>
        </div>
      </section>
      <section className="py-12">
        <div className="aurelia-container max-w-3xl">
          <div className="rounded-md border border-ink/10 bg-white p-8 text-base leading-8 text-ink/66 dark:border-white/10 dark:bg-white/5 dark:text-white/68">
            <p>
              This premium demo is structured for production policy content. In a live launch, this page would be connected to approved legal copy, consent preferences, account data handling, and regional commerce requirements.
            </p>
            <p className="mt-5">
              The current app stores favorites, cart items, viewed products, and theme preference in LocalStorage only.
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
