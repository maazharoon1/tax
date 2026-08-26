import React, { useState, useEffect } from 'react';
import { PageId, ServiceItem, TeamMember, PricingItem, BookkeepingPackage } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { BookingModal } from './components/BookingForm';
import { DocumentUploadModal } from './components/DocumentUploadModal';
import { ClientLoginModal } from './components/ClientLoginModal';

// Page Views
import { HomeView } from './views/HomeView';
import { ServicesView } from './views/ServicesView';
import { TaxSolutionsView } from './views/TaxSolutionsView';
import { BusinessView } from './views/BusinessView';
import { AccountingView } from './views/AccountingView';
import { BookkeepingView } from './views/BookkeepingView';
import { PricingView } from './views/PricingView';
import { CalculatorView } from './views/CalculatorView';
import { ResourcesView } from './views/ResourcesView';
import { BlogView } from './views/BlogView';
import { AboutView } from './views/AboutView';
import { TeamView } from './views/TeamView';
import { CaseStudiesView } from './views/CaseStudiesView';
import { FAQView } from './views/FAQView';
import { ContactView } from './views/ContactView';
import { PortalView } from './views/PortalView';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  
  // Modal Overlays
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  
  // Dynamic modal pre-fills
  const [bookingInitialService, setBookingInitialService] = useState<string | undefined>(undefined);
  const [bookingInitialAdvisor, setBookingInitialAdvisor] = useState<string | undefined>(undefined);
  const [selectedServiceModal, setSelectedServiceModal] = useState<ServiceItem | null>(null);

  // Client authentication state (simulated demo profile)
  const [userProfile, setUserProfile] = useState<{ name: string; email: string } | null>(null);

  // Global Keyboard shortcuts (e.g. ⌘K for Search)
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const handleNavigate = (page: PageId, extraId?: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (serviceName?: string, advisorName?: string) => {
    setBookingInitialService(serviceName || 'Tax Preparation & Filing');
    setBookingInitialAdvisor(advisorName);
    setIsBookingOpen(true);
  };

  const handleSelectService = (service: ServiceItem) => {
    setSelectedServiceModal(service);
  };

  const handleSelectPackage = (pkg: BookkeepingPackage) => {
    handleOpenBooking(`Bookkeeping - ${pkg.name} Package ($${pkg.price}/mo)`);
  };

  const handleSelectPricingItem = (item: PricingItem) => {
    handleOpenBooking(`${item.title} (${item.price})`);
  };

  const handleSelectAdvisor = (advisor: TeamMember) => {
    handleOpenBooking('Advisory Consultation', advisor.name);
  };

  const handleLoginSuccess = (user: { name: string; email: string }) => {
    setUserProfile(user);
    setCurrentPage('portal');
  };

  const handleLogout = () => {
    setUserProfile(null);
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans selection:bg-gold-500 selection:text-navy-950">
      {/* Sticky Top Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenBooking={() => handleOpenBooking()}
        userProfile={userProfile}
        onLogout={handleLogout}
      />

      {/* Main Page Dynamic Routing */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
            onSelectService={handleSelectService}
          />
        )}

        {currentPage === 'services' && (
          <ServicesView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
            selectedServiceModal={selectedServiceModal}
            onCloseModal={() => setSelectedServiceModal(null)}
            onSelectService={handleSelectService}
          />
        )}

        {currentPage === 'tax-solutions' && (
          <TaxSolutionsView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentPage === 'business' && (
          <BusinessView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentPage === 'accounting' && (
          <AccountingView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentPage === 'bookkeeping' && (
          <BookkeepingView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
            onSelectPackage={handleSelectPackage}
          />
        )}

        {currentPage === 'pricing' && (
          <PricingView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
            onSelectPricingItem={handleSelectPricingItem}
          />
        )}

        {currentPage === 'calculator' && (
          <CalculatorView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentPage === 'resources' && (
          <ResourcesView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentPage === 'blog' && (
          <BlogView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentPage === 'about' && (
          <AboutView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentPage === 'team' && (
          <TeamView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
            onSelectAdvisor={handleSelectAdvisor}
          />
        )}

        {currentPage === 'case-studies' && (
          <CaseStudiesView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentPage === 'faq' && (
          <FAQView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {currentPage === 'contact' && (
          <ContactView
            onNavigate={handleNavigate}
            onOpenBooking={() => handleOpenBooking()}
            onOpenUpload={() => setIsUploadOpen(true)}
          />
        )}

        {currentPage === 'portal' && (
          <PortalView
            userProfile={userProfile}
            onOpenUpload={() => setIsUploadOpen(true)}
            onOpenBooking={() => handleOpenBooking()}
            onLogout={handleLogout}
            onOpenLogin={() => setIsLoginOpen(true)}
          />
        )}
      </main>

      {/* Global Comprehensive Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenUpload={() => setIsUploadOpen(true)}
      />

      {/* Interactive Global Modals */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialService={bookingInitialService}
        initialAdvisor={bookingInitialAdvisor}
      />

      <DocumentUploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
      />

      <ClientLoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}

export default App;
