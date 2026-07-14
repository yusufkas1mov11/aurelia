import { FiTrash2 } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { PageTransition } from '../components/common/PageTransition';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { QuantityStepper } from '../components/ui/QuantityStepper';
import { Seo } from '../components/ui/Seo';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatters';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, total, clearCart } = useCart();

  return (
    <PageTransition>
      <Seo title="Cart - AURÉLIA" description="Review your AURÉLIA fragrance cart." />
      <section className="bg-cream pb-12 pt-32 dark:bg-black">
        <div className="aurelia-container">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold">Cart</p>
          <h1 className="mt-5 font-display text-6xl text-ink dark:text-white">Your Selection</h1>
        </div>
      </section>
      <section className="py-12">
        <div className="aurelia-container">
          {!items.length ? (
            <EmptyState title="Your cart is empty" message="Add a fragrance to begin building your private order." actionLabel="Explore Collection" actionTo="/catalog" />
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
              <div className="grid gap-4">
                {items.map((item) => (
                  <article key={item.id} className="grid gap-5 rounded-md border border-ink/10 bg-white p-4 dark:border-white/10 dark:bg-white/5 sm:grid-cols-[120px_1fr_auto] sm:items-center">
                    <Link to={`/fragrance/${item.slug}`} className="overflow-hidden rounded-md bg-cream">
                      <img src={item.image} alt={`${item.name} bottle`} className="h-36 w-full object-cover sm:h-32" />
                    </Link>
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-gold">{item.brand}</p>
                      <h2 className="mt-2 font-display text-3xl text-ink dark:text-white">{item.name}</h2>
                      <p className="mt-2 text-sm text-ink/58 dark:text-white/60">{formatPrice(item.price, item.currency)} · {item.volume} ml</p>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <QuantityStepper value={item.quantity} onChange={(quantity) => updateQuantity(item.id, quantity)} />
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeFromCart(item.id)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-ink/52 transition hover:text-gold dark:text-white/56"
                      >
                        <FiTrash2 /> Remove
                      </button>
                    </div>
                  </article>
                ))}
              </div>
              <aside className="sticky top-28 self-start rounded-md border border-ink/10 bg-white p-6 shadow-aurelia dark:border-white/10 dark:bg-white/5">
                <h2 className="font-display text-3xl text-ink dark:text-white">Order Summary</h2>
                <div className="mt-6 grid gap-3 text-sm text-ink/64 dark:text-white/66">
                  <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
                  <div className="flex justify-between"><span>Delivery</span><span>Complimentary</span></div>
                  <div className="gold-rule my-2" />
                  <div className="flex justify-between text-lg font-semibold text-ink dark:text-white"><span>Total</span><span>{formatPrice(total)}</span></div>
                </div>
                <Button variant="gold" className="mt-7 w-full">Checkout</Button>
                <button type="button" onClick={clearCart} className="mt-4 w-full text-center text-xs font-semibold uppercase tracking-[0.2em] text-ink/48 transition hover:text-gold dark:text-white/50">
                  Clear Cart
                </button>
              </aside>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
