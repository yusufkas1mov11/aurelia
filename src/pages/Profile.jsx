import { FiUser } from 'react-icons/fi';
import { PageTransition } from '../components/common/PageTransition';
import { EmptyState } from '../components/ui/EmptyState';
import { Seo } from '../components/ui/Seo';

export default function Profile() {
  return (
    <PageTransition>
      <Seo title="Profile - AURÉLIA" description="AURÉLIA private client profile." />
      <section className="pt-32">
        <div className="aurelia-container">
          <EmptyState
            icon={FiUser}
            title="Private profile"
            message="Client login, order history, and personalized recommendations are ready for backend connection."
            actionLabel="Explore Collection"
            actionTo="/catalog"
          />
        </div>
      </section>
    </PageTransition>
  );
}
