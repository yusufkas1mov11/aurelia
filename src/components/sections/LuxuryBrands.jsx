import { brands } from '../../data/brands';
import { BrandCard } from '../cards/BrandCard';
import { Section } from '../ui/Section';

export function LuxuryBrands() {
  return (
    <Section
      eyebrow="Luxury Brands"
      title="Houses with a distinct point of view"
      subtitle="AURÉLIA curates niche studios and modern luxury maisons with precise materials, elegant projection, and memorable signatures."
      className="bg-cream dark:bg-black"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {brands.slice(0, 6).map((brand) => (
          <BrandCard key={brand.slug} brand={brand} />
        ))}
      </div>
    </Section>
  );
}
