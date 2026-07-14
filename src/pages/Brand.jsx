import { useParams } from 'react-router-dom';
import { PageTransition } from '../components/common/PageTransition';
import { ProductCard } from '../components/cards/ProductCard';
import { EmptyState } from '../components/ui/EmptyState';
import { Section } from '../components/ui/Section';
import { Seo } from '../components/ui/Seo';
import { getBrandBySlug } from '../data/brands';
import { fragrances } from '../data/fragrances';

export default function Brand() {
  const { slug } = useParams();
  const brand = getBrandBySlug(slug);
  const products = fragrances.filter((product) => product.brandSlug === slug);

  if (!brand) {
    return (
      <PageTransition>
        <section className="pt-32">
          <div className="aurelia-container">
            <EmptyState title="Brand not found" message="This house is not currently part of the AURÉLIA edit." actionLabel="Open Catalog" actionTo="/catalog" />
          </div>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <Seo title={`${brand.name} - AURÉLIA Luxury Brand`} description={brand.description} image={brand.image} />
      <section className="relative min-h-[78vh] overflow-hidden bg-ink pt-32 text-white">
        <img src={brand.image} alt={`${brand.name} fragrance collection`} className="absolute inset-0 h-full w-full object-cover opacity-54" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/64 to-transparent" />
        <div className="aurelia-container relative z-10 flex min-h-[58vh] items-center">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">{brand.origin} · Since {brand.since}</p>
            <h1 className="mt-5 font-display text-6xl leading-tight text-white sm:text-7xl">{brand.name}</h1>
            <p className="mt-6 text-lg leading-8 text-white/76">{brand.description}</p>
          </div>
        </div>
      </section>
      <Section eyebrow="History" title="A precise house signature" subtitle={brand.story}>
        <div className="grid gap-4 md:grid-cols-3">
          {brand.facts.map((fact) => (
            <div key={fact} className="rounded-md border border-ink/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
              <p className="font-display text-2xl text-ink dark:text-white">{fact}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section eyebrow="Popular Fragrances" title={`Selected from ${brand.name}`} className="bg-cream dark:bg-black">
        {products.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState title="No fragrances yet" message="This house will be updated soon." />
        )}
      </Section>
      <Section eyebrow="Collections" title="The edit">
        <div className="grid gap-6 md:grid-cols-3">
          {['Signature', 'Seasonal Reserve', 'Private Atelier'].map((collection) => (
            <article key={collection} className="rounded-md border border-ink/10 bg-white p-7 dark:border-white/10 dark:bg-white/5">
              <p className="text-xs uppercase tracking-[0.24em] text-gold">Collection</p>
              <h2 className="mt-4 font-display text-3xl text-ink dark:text-white">{collection}</h2>
              <p className="mt-3 text-sm leading-7 text-ink/62 dark:text-white/66">
                A refined selection focused on material quality, projection, and emotional clarity.
              </p>
            </article>
          ))}
        </div>
      </Section>
    </PageTransition>
  );
}
