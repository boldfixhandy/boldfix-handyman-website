import React, { Component, type ReactNode } from 'react';
import { AppProvider, useApp } from './context/AppContext.tsx';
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
import { AuthPage } from './pages/AuthPage.tsx';
import { PortalPage } from './pages/PortalPage.tsx';
import { AdminPage } from './pages/AdminPage.tsx';
import { LegalPage } from './pages/LegalPage.tsx';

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
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.href = '/';
              }}
              className="px-6 py-2.5 rounded-full bg-[#0B1F3A] text-white text-sm font-semibold"
            >
              Return Home
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function BoldfixRouter() {
  const { currentPath } = useApp();

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '') return <HomePage />;
    if (currentPath === '/services') return <ServicesPage />;
    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '').split('/')[0] || '';
      return <ServiceDetailPage slug={slug} />;
    }
    if (currentPath === '/how-it-works') return <HowItWorksPage />;
    if (currentPath === '/pricing') return <PricingPage />;
    if (currentPath === '/professionals') return <ProfessionalsPage />;
    if (currentPath === '/reviews') return <ReviewsPage />;
    if (currentPath === '/about') return <AboutPage />;
    if (currentPath === '/service-areas') return <ServiceAreasPage />;
    if (currentPath === '/faqs') return <FaqsPage />;
    if (currentPath === '/book') return <BookPage />;
    if (currentPath === '/contact') return <ContactPage />;
    if (currentPath === '/login') return <AuthPage mode="login" />;
    if (currentPath === '/register') return <AuthPage mode="register" />;
    if (currentPath === '/portal') return <PortalPage />;
    if (currentPath === '/admin') return <AdminPage />;
    if (currentPath === '/privacy') return <LegalPage type="privacy" />;
    if (currentPath === '/terms') return <LegalPage type="terms" />;
    return <HomePage />;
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

export default function App({ initialRoute }: { initialRoute?: string } = {}) {
  return (
    <ErrorBoundary>
      <AppProvider initialRoute={initialRoute}>
        <BoldfixRouter />
      </AppProvider>
    </ErrorBoundary>
  );
}
