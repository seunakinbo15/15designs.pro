import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  // Close mobile drawer automatically on navigation
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems = [
    { to: '/', label: t.footer.homeLink, end: true },
    { to: '/work', label: t.nav.work, end: false },
    { to: '/motion-lab', label: t.nav.motionLab, end: false },
    { to: '/capabilities', label: t.nav.capabilities, end: false },
    { to: '/philosophy', label: t.nav.philosophy, end: false },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5E5E5] bg-[#FFFFFF]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-[1360px] items-center justify-between gap-6 px-4 sm:px-8 lg:px-12">
        {/* Zone 1: Brand Lockup */}
        <Link
          to="/"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2"
          aria-label="15Designs Home"
        >
          <img
            src="/brand/1.svg"
            alt="15Designs geometric emblem"
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 border border-[#E5E5E5] object-contain"
          />
          <span className="text-[1.0625rem] font-black uppercase tracking-[-0.04em] text-[#0A0A0A]">
            15DESIGNS
          </span>
        </Link>

        {/* Zone 2: Desktop Route NavLinks with #FFF000 active underline */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `group relative py-1.5 text-[0.875rem] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-4 ${
                  isActive
                    ? 'font-bold text-[#0A0A0A]'
                    : 'font-medium text-[#525252] hover:text-[#0A0A0A]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-[#FFF000] transition-transform duration-200 ease-out ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary CTA (Desktop) */}
        <div className="hidden lg:flex items-center gap-6 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em]"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[36px] px-1.5 py-1 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] ${
                lang === 'en'
                  ? 'border-b-2 border-[#FFF000] font-bold text-[#0A0A0A]'
                  : 'border-b-2 border-transparent text-[#737373] hover:text-[#0A0A0A]'
              }`}
            >
              EN
            </button>
            <span aria-hidden="true" className="text-[#D4D4D4] font-normal">
              |
            </span>
            <button
              type="button"
              onClick={() => setLang('fr')}
              aria-pressed={lang === 'fr'}
              className={`min-h-[36px] px-1.5 py-1 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] ${
                lang === 'fr'
                  ? 'border-b-2 border-[#FFF000] font-bold text-[#0A0A0A]'
                  : 'border-b-2 border-transparent text-[#737373] hover:text-[#0A0A0A]'
              }`}
            >
              FR
            </button>
          </div>

          <Link
            to="/contact"
            className="inline-flex min-h-[42px] items-center justify-center bg-[#0A0A0A] px-5 py-2.5 text-[0.8125rem] font-bold uppercase tracking-[0.06em] text-[#FFFFFF] transition-colors duration-200 hover:bg-[#FFF000] hover:text-[#0A0A0A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2"
          >
            {t.nav.startProject}
          </Link>
        </div>

        {/* Mobile Controls (Compact EN|FR + Drawer Trigger) */}
        <div className="flex lg:hidden items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em]"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[44px] px-1.5 cursor-pointer ${
                lang === 'en'
                  ? 'border-b-2 border-[#FFF000] font-bold text-[#0A0A0A]'
                  : 'text-[#737373]'
              }`}
            >
              EN
            </button>
            <span aria-hidden="true" className="text-[#D4D4D4]">
              |
            </span>
            <button
              type="button"
              onClick={() => setLang('fr')}
              aria-pressed={lang === 'fr'}
              className={`min-h-[44px] px-1.5 cursor-pointer ${
                lang === 'fr'
                  ? 'border-b-2 border-[#FFF000] font-bold text-[#0A0A0A]'
                  : 'text-[#737373]'
              }`}
            >
              FR
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#E5E5E5] bg-[#FFFFFF] text-[#0A0A0A] transition-colors hover:bg-[#F5F5F3] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#E5E5E5] bg-[#FFFFFF]"
        >
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto max-w-[1360px] divide-y divide-[#E5E5E5] px-4 sm:px-8"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex min-h-[52px] items-center justify-between text-base transition-colors hover:bg-[#F5F5F3] ${
                    isActive
                      ? 'font-black text-[#0A0A0A]'
                      : 'font-semibold text-[#3F3F46]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-2.5">
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 bg-[#FFF000] ring-1 ring-[#0A0A0A]/20"
                        />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <span aria-hidden="true" className="text-sm text-[#737373]">
                      →
                    </span>
                  </>
                )}
              </NavLink>
            ))}
            <div className="py-4">
              <Link
                to="/contact"
                className="flex min-h-[48px] w-full items-center justify-center bg-[#0A0A0A] px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#FFFFFF] transition-colors hover:bg-[#FFF000] hover:text-[#0A0A0A]"
              >
                {t.nav.startProject}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
