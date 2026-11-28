import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { ScrollToTop } from './components/ScrollToTop';
import { SeoHead } from './components/SeoHead';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';

// Route-level code splitting for secondary pages (keeps initial Home bundle lean)
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const WorkPage = lazy(() =>
  import('./pages/WorkPage').then((m) => ({ default: m.WorkPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

function RouteFallback() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="mx-auto flex min-h-[60vh] max-w-6xl items-center justify-center px-4 py-20"
    >
      <div className="h-1 w-16 overflow-hidden rounded-full bg-[#E4E4E7] dark:bg-[#222227]">
        <div className="h-full w-1/2 bg-[#0E0E11] dark:bg-[#FFF000]" />
      </div>
    </div>
  );
}

function AppShell() {
  const { lang } = useApp();

  return (
    <BrowserRouter>
      <ScrollToTop />
      <SeoHead />
      <div className="flex min-h-screen flex-col bg-[#F8F8F6] dark:bg-[#0B0B0D] text-[#0E0E11] dark:text-white transition-colors duration-200">
        {/* WCAG 2.2 AA Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-[4px] focus:bg-[#FFF000] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#0B0B0D] focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#0B0B0D]"
        >
          {lang === 'fr' ? 'Aller au contenu principal' : 'Skip to main content'}
        </a>

        <Navbar />

        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/work/:slug" element={<WorkPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
