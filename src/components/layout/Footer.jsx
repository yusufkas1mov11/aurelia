import { FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import logoDark from '../../assets/logo/aurelia-logo-dark.svg';
import monogram from '../../assets/logo/aurelia-monogram.svg';
import { NAV_ITEMS, ROUTES } from '../../constants/routes';
import { NewsletterForm } from '../forms/NewsletterForm';

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream py-16 dark:border-white/10 dark:bg-black">
      <div className="aurelia-container">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1.4fr_1fr]">
          <div>
            <img src={logoDark} alt="AURÉLIA" className="h-12" />
            <p className="mt-5 max-w-sm text-sm leading-7 text-ink/62 dark:text-white/66">
              A modern digital boutique for niche and luxury fragrances, curated with editorial restraint and technical precision.
            </p>
            <div className="mt-6 flex gap-3">
              {[FiInstagram, FiFacebook, FiTwitter].map((Icon, index) => (
                <a
                  key={index}
                  href="#top"
                  aria-label="Social link"
                  className="grid h-11 w-11 place-items-center rounded-full border border-ink/12 text-ink transition hover:border-gold hover:text-gold dark:border-white/12 dark:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">Navigation</h2>
              <nav className="mt-5 grid gap-3">
                <Link to={ROUTES.home} className="text-sm text-ink/68 transition hover:text-gold dark:text-white/68">Home</Link>
                {NAV_ITEMS.map((item) => (
                  <Link key={item.to} to={item.to} className="text-sm text-ink/68 transition hover:text-gold dark:text-white/68">
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">Client Care</h2>
              <div className="mt-5 grid gap-3 text-sm text-ink/68 dark:text-white/68">
                <a href="mailto:concierge@aurelia.paris" className="transition hover:text-gold">concierge@aurelia.paris</a>
                <a href="tel:+12125550128" className="transition hover:text-gold">+1 212 555 0128</a>
                <Link to="/privacy" className="transition hover:text-gold">Privacy Policy</Link>
                <Link to="/terms" className="transition hover:text-gold">Terms of Use</Link>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">Private Edit</h2>
            <p className="mt-5 text-sm leading-7 text-ink/62 dark:text-white/66">Receive seasonal launches, quiet exclusives, and scent notes.</p>
            <div className="mt-5">
              <NewsletterForm compact />
            </div>
          </div>
        </div>
        <div className="gold-rule my-10" />
        <div className="flex flex-col items-center justify-between gap-4 text-xs uppercase tracking-[0.22em] text-ink/46 dark:text-white/46 sm:flex-row">
          <span>© 2026 AURÉLIA</span>
          <img src={monogram} alt="" className="h-10 w-10" />
          <span>The Art of Fragrance</span>
        </div>
      </div>
    </footer>
  );
}
