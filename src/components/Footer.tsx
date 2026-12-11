import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  FACEBOOK_URL,
  SITE_DOMAIN,
  WHATSAPP_DISPLAY,
} from '../data/translations';
import { BrandMark } from './BrandMark';

function FacebookIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function Footer() {
  const { t } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4E4E7] dark:border-white/[0.08] bg-[#F8F8F6] dark:bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000] rounded-sm"
            >
              <BrandMark />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {t.footer.tagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-bold text-[#0E0E11] dark:text-white">
              {t.footer.navigation}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#52525B] dark:text-[#A1A1AA]">
              <li>
                <Link
                  to="/"
                  className="hover:text-[#0E0E11] dark:hover:text-white transition-colors"
                >
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-[#0E0E11] dark:hover:text-white transition-colors"
                >
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link
                  to="/work"
                  className="hover:text-[#0E0E11] dark:hover:text-white transition-colors"
                >
                  {t.nav.work}
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-[#0E0E11] dark:hover:text-white transition-colors"
                >
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#0E0E11] dark:hover:text-white transition-colors"
                >
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct & Social Column */}
          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-bold text-[#0E0E11] dark:text-white">
              {t.footer.direct}
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-1.5 text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E11] dark:hover:text-white transition-colors"
                >
                  <span>{CONTACT_EMAIL}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(t.whatsappDefaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E11] dark:hover:text-white transition-colors"
                >
                  <span>WhatsApp · {WHATSAPP_DISPLAY}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.contact.facebookLabel}
                  className="inline-flex items-center gap-2 text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E11] dark:hover:text-[#FFF000] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000] rounded-sm"
                >
                  <FacebookIcon className="h-4 w-4 shrink-0" />
                  <span>{t.footer.facebook}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                {SITE_DOMAIN}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E4E4E7] dark:border-white/[0.08] pt-6 text-xs text-[#52525B] dark:text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} 15Designs Limited. {t.footer.rights}
          </p>
          <div className="flex items-center gap-4">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.contact.facebookLabel}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#E4E4E7] dark:border-white/[0.08] text-[#52525B] dark:text-[#A1A1AA] hover:border-[#0E0E11]/40 hover:text-[#0E0E11] dark:hover:border-[#FFF000]/60 dark:hover:text-[#FFF000] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
            >
              <FacebookIcon className="h-3.5 w-3.5" />
            </a>
            <span>English · Français</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
