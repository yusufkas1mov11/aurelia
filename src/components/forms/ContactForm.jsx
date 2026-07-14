import { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import { useToast } from '../../context/ToastContext';
import { Button } from '../ui/Button';

const initialState = {
  name: '',
  email: '',
  message: '',
};

export function ContactForm() {
  const [form, setForm] = useState(initialState);
  const { addToast } = useToast();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    addToast({ title: 'Message received', message: 'A fragrance advisor will respond shortly.' });
    setForm(initialState);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-ink dark:text-white">
          Name
          <input
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className="h-13 rounded-md border border-ink/12 bg-white px-4 text-ink outline-none transition focus:border-gold dark:border-white/12 dark:bg-white/8 dark:text-white"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink dark:text-white">
          Email
          <input
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className="h-13 rounded-md border border-ink/12 bg-white px-4 text-ink outline-none transition focus:border-gold dark:border-white/12 dark:bg-white/8 dark:text-white"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium text-ink dark:text-white">
        Message
        <textarea
          name="message"
          required
          rows="7"
          value={form.message}
          onChange={handleChange}
          className="rounded-md border border-ink/12 bg-white px-4 py-3 text-ink outline-none transition focus:border-gold dark:border-white/12 dark:bg-white/8 dark:text-white"
        />
      </label>
      <Button type="submit" variant="gold" icon={FiSend} className="justify-self-start">
        Send Message
      </Button>
    </form>
  );
}
