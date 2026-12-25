import React, { Component, Suspense, lazy, type ReactNode } from 'react';
import { AppProvider, useApp } from './context/AppContext.tsx';
import { SERVICE_CATEGORIES } from './data/servicesCatalog.ts';
import { stripLangPrefix } from './utils/wpRuntime.ts';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { ServicesPage } from './pages/ServicesPage.tsx';
import { ServiceDetailPage } from './pages/ServiceDetailPage.tsx';
import { HowItWorksPage } from './pages/HowItWorksPage.tsx';
import { PricingPage } from './pages/PricingPage.tsx';
import { ProfessionalsPage } from './pages/ProfessionalsPage.tsx';
import { ReviewsPage } from './pages/ReviewsPage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { ServiceAreasPage } from './pages/ServiceAreasPage.tsx';
import { FaqsPage } from './pages/FaqsPage.tsx';
import { BookPage } from './pages/BookPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { LegalPage } from './pages/LegalPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';

// Code-split authenticated & internal routes so Firebase and admin/portal code never load on public pages
const AuthPage = lazy(() =>
  import('./pages/AuthPage.tsx').then((m) => ({ default: m.AuthPage })),
);
const PortalPage = lazy(() =>
  import('./pages/PortalPage.tsx').then((m) => ({ default: m.PortalPage })),
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage.tsx').then((m) => ({ default: m.AdminPage })),
);

const KNOWN_SERVICE_SLUGS = new Set(SERVICE_CATEGORIES.map((s) => s.slug));

function AppRouteFallback() {
  return (
    <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-24 text-center text-sm text-[#0F1B2D]/65">
      Loading…
    </div>
  );
}

class ErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F9F7F2] px-6 text-center">
          <div className="max-w-md space-y-4">
            <h1 className="font-serif text-3xl text-[#0F1B2D]">Something interrupted this view.</h1>
            <p className="text-sm text-[#0F1B2D]/75">{this.state.message}</p>
            <a
              href="/"
              className="inline-block px-6 py-2.5 rounded-full bg-[#0B1F3A] text-white text-sm font-semibold"
            >
              Return Home
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function BoldfixRouter() {
  const { currentPath } = useApp();
  const { lang, baseRoute } = stripLangPrefix(currentPath);

  const renderPage = () => {
    if (baseRoute === '/') return <HomePage />;
    if (baseRoute === '/services/') return <ServicesPage />;
    if (baseRoute.startsWith('/services/')) {
      const rest = baseRoute.slice('/services/'.length);
      const segments = rest.split('/').filter(Boolean);
      if (segments.length === 1 && KNOWN_SERVICE_SLUGS.has(segments[0])) {
        return <ServiceDetailPage slug={segments[0]} />;
      }
      return <NotFoundPage />;
    }
    if (baseRoute === '/how-it-works/') return <HowItWorksPage />;
    if (baseRoute === '/pricing/') return <PricingPage />;
    if (baseRoute === '/professionals/') return <ProfessionalsPage />;
    if (baseRoute === '/reviews/') return <ReviewsPage />;
    if (baseRoute === '/about/') return <AboutPage />;
    if (baseRoute === '/service-areas/') return <ServiceAreasPage />;
    if (baseRoute === '/faqs/') return <FaqsPage />;
    if (baseRoute === '/book/') return <BookPage />;
    if (baseRoute === '/contact/') return <ContactPage />;
    if (baseRoute === '/privacy/') return <LegalPage type="privacy" />;
    if (baseRoute === '/terms/') return <LegalPage type="terms" />;

    // App-only routes exist at English root (not duplicated under /am/)
    if (lang === 'en') {
      if (baseRoute === '/login/') {
        return (
          <Suspense fallback={<AppRouteFallback />}>
            <AuthPage mode="login" />
          </Suspense>
        );
      }
      if (baseRoute === '/register/') {
        return (
          <Suspense fallback={<AppRouteFallback />}>
            <AuthPage mode="register" />
          </Suspense>
        );
      }
      if (baseRoute === '/portal/') {
        return (
          <Suspense fallback={<AppRouteFallback />}>
            <PortalPage />
          </Suspense>
        );
      }
      if (baseRoute === '/admin/') {
        return (
          <Suspense fallback={<AppRouteFallback />}>
            <AdminPage />
          </Suspense>
        );
      }
    }

    return <NotFoundPage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F2] text-[#0F1B2D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0B1F3A] focus:text-white focus:text-sm"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default function App({
  initialRoute,
  initialAmLocale = null,
}: {
  initialRoute?: string;
  initialAmLocale?: import('./data/amharicLocale.ts').AmharicLocaleBundle | null;
} = {}) {
  return (
    <ErrorBoundary>
      <AppProvider initialRoute={initialRoute} initialAmLocale={initialAmLocale}>
        <BoldfixRouter />
      </AppProvider>
    </ErrorBoundary>
  );
}
