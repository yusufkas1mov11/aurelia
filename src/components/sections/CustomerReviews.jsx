import { reviews } from '../../data/reviews';
import { ReviewCard } from '../cards/ReviewCard';
import { Section } from '../ui/Section';

export function CustomerReviews() {
  return (
    <Section
      eyebrow="Customer Reviews"
      title="Quiet praise from exacting clients"
      subtitle="Designed for collectors, editors, and people who know that scent is part of personal architecture."
      className="bg-cream dark:bg-black"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </Section>
  );
}
