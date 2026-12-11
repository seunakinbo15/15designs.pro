import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandMark } from './BrandMark';

export function Navbar() {
  const { theme, toggleTheme, lang, setLang, t } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/services', label: t.nav.services, end: false },
    { to: '/work', label: t.nav.work, end: false },
    { to: '/about', label: t.nav.about, end: false },
    { to: '/contact', label: t.nav.contact, end: false },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E4E4E7] dark:border-white/[0.08] bg-[#F8F8F6]/90 dark:bg-[#09090B]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Lockup */}
        <Link
          to="/"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000] rounded-sm shrink-0"
          aria-label="15Designs Home"
        >
          <BrandMark />
        </Link>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000] rounded-sm ${
                  isActive
                    ? 'text-[#0E0E11] dark:text-white'
                    : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E11] dark:hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#0E0E11] dark:bg-[#FFF000]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Language Toggle, Theme Toggle, Primary CTA & Mobile Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* EN | FR Switcher */}
          <div
            role="group"
            aria-label={t.nav.langSwitch}
            className="inline-flex items-center rounded-[4px] border border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#121215] p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[32px] min-w-[32px] sm:min-w-[34px] px-2 rounded-[2px] transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-[#FFF000] text-[#09090B]'
                  : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E11] dark:hover:text-[#FAFAFA]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('fr')}
              aria-pressed={lang === 'fr'}
              className={`min-h-[32px] min-w-[32px] sm:min-w-[34px] px-2 rounded-[2px] transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                lang === 'fr'
                  ? 'bg-[#FFF000] text-[#09090B]'
                  : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E11] dark:hover:text-[#FAFAFA]'
              }`}
            >
              FR
            </button>
          </div>

          {/* Light / Dark Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#121215] text-[#0E0E11] dark:text-[#FAFAFA] hover:border-[#0E0E11]/30 dark:hover:border-[#FFF000]/45 active:scale-[0.95] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* Desktop Primary CTA */}
          <Link
            to="/contact"
            className="hidden lg:inline-flex min-h-[40px] items-center justify-center rounded-[4px] bg-[#FFF000] px-4 py-2 text-xs font-bold tracking-[-0.01em] text-[#09090B] hover:bg-[#F2E400] hover:scale-[1.02] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FFF000] dark:focus-visible:ring-offset-[#09090B]"
          >
            {t.nav.cta}
          </Link>

          {/* Mobile Drawer Toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-[4px] border border-[#E4E4E7] dark:border-white/[0.08] bg-white dark:bg-[#121215] text-[#0E0E11] dark:text-[#FAFAFA] active:scale-[0.96] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF000]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#E4E4E7] dark:border-white/[0.08] bg-[#F8F8F6] dark:bg-[#09090B] px-4 pb-6 pt-3"
        >
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-[#E4E4E7] dark:divide-white/[0.08]">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[48px] items-center justify-between py-3 font-display text-lg font-bold tracking-[-0.02em] transition-colors ${
                    isActive
                      ? 'text-[#0E0E11] dark:text-[#FFF000]'
                      : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E11] dark:hover:text-white'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center rounded-[4px] bg-[#FFF000] px-5 py-3 text-sm font-bold text-[#0B0B0D] hover:bg-[#F2E400] transition-colors"
            >
              {t.nav.cta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
