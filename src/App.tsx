import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ScrollToTop } from './components/ScrollToTop';
import { Header } from './components/Header';
import { GlobalFooter } from './components/GlobalFooter';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { MotionLabPage } from './pages/MotionLabPage';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { PhilosophyPage } from './pages/PhilosophyPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#0A0A0A]">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/work/:slug" element={<CaseStudyPage />} />
              <Route path="/motion-lab" element={<MotionLabPage />} />
              <Route path="/capabilities" element={<CapabilitiesPage />} />
              <Route path="/philosophy" element={<PhilosophyPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <GlobalFooter />
        </div>
      </LanguageProvider>
    </BrowserRouter>
  );
}
