import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import { ToastProvider } from '@/components/Toast';
import { SeoMeta } from '@/components/SeoMeta';
import { Footer } from '@/components/Footer';
import { NavBar } from '@/components/NavBar';
import HomePage from '@/pages/HomePage';
import ToolPage, { TOOL_ROUTES } from '@/pages/ToolPage';
import PlatformCalculatorPage, { PLATFORM_ROUTES } from '@/pages/PlatformCalculatorPage';
import GuidesPage from '@/pages/GuidesPage';
import AboutPage from '@/pages/AboutPage';
import ContactPage from '@/pages/ContactPage';
import PrivacyPage from '@/pages/PrivacyPage';
import TermsPage from '@/pages/TermsPage';
import DisclosurePage from '@/pages/DisclosurePage';
import './index.css';

function InnerPages({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar activeTab="" onTabChange={() => {}} />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
    <AppProvider>
      <BrowserRouter>
        <SeoMeta />
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            {TOOL_ROUTES.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={<ToolPage route={route} />}
              />
            ))}
            {PLATFORM_ROUTES.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={<PlatformCalculatorPage route={route} />}
              />
            ))}
            <Route path="/guides" element={<InnerPages><GuidesPage /></InnerPages>} />
            <Route path="/about" element={<InnerPages><AboutPage /></InnerPages>} />
            <Route path="/contact" element={<InnerPages><ContactPage /></InnerPages>} />
            <Route path="/privacy-policy" element={<InnerPages><PrivacyPage /></InnerPages>} />
            <Route path="/terms" element={<InnerPages><TermsPage /></InnerPages>} />
            <Route path="/disclosure" element={<InnerPages><DisclosurePage /></InnerPages>} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AppProvider>
    </ToastProvider>
  </StrictMode>
);
