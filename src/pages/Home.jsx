import { PageTransition } from '../components/common/PageTransition';
import { AiRecommendationForm } from '../components/forms/AiRecommendationForm';
import { CustomerReviews } from '../components/sections/CustomerReviews';
import { Hero } from '../components/sections/Hero';
import { LuxuryBrands } from '../components/sections/LuxuryBrands';
import { Newsletter } from '../components/sections/Newsletter';
import { PerfumeOfTheDay } from '../components/sections/PerfumeOfTheDay';
import { ProductRail } from '../components/sections/ProductRail';
import { SeasonalCollection } from '../components/sections/SeasonalCollection';
import { Section } from '../components/ui/Section';
import { Seo } from '../components/ui/Seo';
import { fragrances } from '../data/fragrances';

export default function Home() {
  const featured = fragrances.filter((product) => product.isFeatured).slice(0, 3);
  const newArrivals = fragrances.filter((product) => product.isNew).slice(0, 3);
  const bestSellers = fragrances.filter((product) => product.isBestSeller).slice(0, 3);
  const perfumeOfTheDay = fragrances[0];

  return (
    <PageTransition>
      <Seo />
      <Hero />
      <ProductRail
        id="featured"
        eyebrow="Featured Fragrances"
        title="Signatures with lasting presence"
        subtitle="A considered edit of fragrances with exceptional structure, beautiful materials, and a refined trail."
        products={featured}
      />
      <LuxuryBrands />
      <ProductRail
        eyebrow="New Arrivals"
        title="Freshly opened in the boutique"
        subtitle="Recent launches selected for clarity, wearability, and modern character."
        products={newArrivals}
      />
      <ProductRail
        eyebrow="Best Sellers"
        title="The bottles clients return to"
        subtitle="Proven signatures with high ratings, strong performance, and a memorable drydown."
        products={bestSellers}
        className="bg-cream dark:bg-black"
      />
      <SeasonalCollection />
      <PerfumeOfTheDay product={perfumeOfTheDay} />
      <Section
        eyebrow="AI Recommendation"
        title="Find the fragrance that feels inevitable"
        subtitle="A guided local recommendation experience that can be connected to a real backend service."
        className="bg-cream dark:bg-black"
      >
        <AiRecommendationForm />
      </Section>
      <CustomerReviews />
      <Newsletter />
    </PageTransition>
  );
}
