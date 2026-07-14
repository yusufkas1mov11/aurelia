import { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import { useToast } from '../../context/ToastContext';
import { Button } from '../ui/Button';

export function NewsletterForm({ compact = false }) {
  const [email, setEmail] = useState('');
  const { addToast } = useToast();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    addToast({ title: 'Subscription confirmed', message: 'Your private edit will arrive soon.' });
    setEmail('');
  };

  return (
    <form onSubmit={handleSubmit} className={`flex gap-3 ${compact ? 'flex-col sm:flex-row' : 'flex-col md:flex-row'}`}>
      <label className="sr-only" htmlFor={compact ? 'footer-email' : 'newsletter-email'}>
        Email address
      </label>
      <input
        id={compact ? 'footer-email' : 'newsletter-email'}
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email address"
        className="h-14 min-w-0 flex-1 rounded-md border border-ink/12 bg-white px-5 text-sm text-ink outline-none transition placeholder:text-ink/42 focus:border-gold dark:border-white/12 dark:bg-white/8 dark:text-white dark:placeholder:text-white/42"
      />
      <Button type="submit" variant="gold" icon={FiSend}>
        Subscribe
      </Button>
    </form>
  );
}
