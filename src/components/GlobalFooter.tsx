import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function GlobalFooter() {
  const { t } = useLanguage();

  const sitemapPrimary = [
    { to: '/', label: t.footer.homeLink },
    { to: '/work', label: t.nav.work },
    { to: '/motion-lab', label: t.nav.motionLab },
  ];

  const sitemapSecondary = [
    { to: '/capabilities', label: t.nav.capabilities },
    { to: '/philosophy', label: t.nav.philosophy },
    { to: '/contact', label: t.footer.contactLink },
  ];

  return (
    <footer className="border-t border-white/15 bg-[#0A0A0A] text-[#FFFFFF]">
      {/* Executive Footer CTA + Multi-Column Sitemap */}
      <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Executive Callout */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <img
                src="/brand/2.svg"
                alt="15Designs Signal Yellow Emblem"
                width={38}
                height={38}
                className="h-9 w-9 shrink-0 border border-white/15 object-contain"
              />
              <p className="editorial-kicker text-[#FFF000]">
                {t.footer.kicker}
              </p>
            </div>

            <h2 className="editorial-display mt-6 max-w-xl text-[clamp(2rem,4vw,3.35rem)] text-[#FFFFFF]">
              {t.footer.headline}
            </h2>

            <div className="mt-8">
              <Link
                to="/contact"
                className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#FFF000] px-6 py-3.5 text-xs font-black uppercase tracking-[0.1em] text-[#0A0A0A] transition-colors duration-200 hover:bg-[#FFFFFF] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
              >
                <span>{t.footer.cta}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Sitemap Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:border-l lg:border-white/15 lg:pl-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                {t.footer.navTitle}
              </p>
              <ul className="mt-4 space-y-3">
                {sitemapPrimary.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm font-medium text-[#D4D4D4] transition-colors hover:text-[#FFF000]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                15DESIGNS
              </p>
              <ul className="mt-4 space-y-3">
                {sitemapSecondary.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm font-medium text-[#D4D4D4] transition-colors hover:text-[#FFF000]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                {t.footer.directTitle}
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href="mailto:info@15designs.pro"
                    className="font-semibold text-[#FFFFFF] underline decoration-[#FFF000]/70 underline-offset-4 transition-colors hover:text-[#FFF000]"
                  >
                    info@15designs.pro
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.15designs.pro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#A3A3A3] transition-colors hover:text-[#FFFFFF]"
                  >
                    www.15designs.pro
                  </a>
                </li>
                <li className="text-[#8A8A8A]">{t.footer.languagesLabel}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Contact Strip */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-3 px-4 py-6 text-xs text-[#8A8A8A] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p className="font-medium tracking-[0.04em] text-[#D4D4D4]">
            {t.footer.contactStrip}
          </p>
          <p className="tabular-nums">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
