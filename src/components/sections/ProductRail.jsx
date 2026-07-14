import { ProductCard } from '../cards/ProductCard';
import { Section } from '../ui/Section';

export function ProductRail({ id, eyebrow, title, subtitle, products, className = '' }) {
  return (
    <Section id={id} eyebrow={eyebrow} title={title} subtitle={subtitle} className={className}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} priority={index === 0} />
        ))}
      </div>
    </Section>
  );
}
