import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
} from '../data/translations';
import { BrandMark } from './BrandMark';

export function Footer() {
  const { t } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4E4E7] dark:border-[#222227] bg-[#F8F8F6] dark:bg-[#0B0B0D]">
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

          {/* Direct Contact Column */}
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
              <li className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                15designs.pro
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E4E4E7] dark:border-[#222227] pt-6 text-xs text-[#52525B] dark:text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} 15Designs Limited. {t.footer.rights}
          </p>
          <p>English · Français</p>
        </div>
      </div>
    </footer>
  );
}
