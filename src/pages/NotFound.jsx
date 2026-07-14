import { PageTransition } from '../components/common/PageTransition';
import { EmptyState } from '../components/ui/EmptyState';
import { Seo } from '../components/ui/Seo';

export default function NotFound() {
  return (
    <PageTransition>
      <Seo title="404 - AURÉLIA" description="The requested AURÉLIA page was not found." />
      <section className="pt-32">
        <div className="aurelia-container">
          <EmptyState title="Page not found" message="The page you are looking for has moved or does not exist." actionLabel="Return Home" actionTo="/" />
        </div>
      </section>
    </PageTransition>
  );
}
