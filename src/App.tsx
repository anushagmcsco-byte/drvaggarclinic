import React from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { AuthProvider } from './context/AuthContext';
import { BlogProvider } from './context/BlogContext';
import { TopBar } from './components/layout/TopBar';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { FloatingEmergencyWidget } from './components/common/FloatingEmergencyWidget';
import { AppointmentModal } from './components/common/AppointmentModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesOverviewPage } from './pages/ServicesOverviewPage';
import { CardiologyPage } from './pages/CardiologyPage';
import { NephrologyPage } from './pages/NephrologyPage';
import { DiagnosticTestsPage } from './pages/DiagnosticTestsPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ContactPage } from './pages/ContactPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

const AppContent: React.FC = () => {
  const { currentPath } = useRouter();

  const isAdminRoute = currentPath === '/admin' || currentPath === '/admin/login';

  // Determine current page route
  const renderCurrentPage = () => {
    // Admin routes
    if (currentPath === '/admin/login') {
      return <AdminLoginPage />;
    }
    if (currentPath === '/admin') {
      return <AdminDashboardPage />;
    }

    // Exact paths
    if (currentPath === '/' || currentPath === '') {
      return <HomePage />;
    }
    if (currentPath === '/about-us') {
      return <AboutPage />;
    }
    if (currentPath === '/services') {
      return <ServicesOverviewPage />;
    }
    if (currentPath === '/services/cardiology-services') {
      return <CardiologyPage />;
    }
    if (currentPath === '/services/nephrology-services') {
      return <NephrologyPage />;
    }
    if (currentPath === '/services/diagnostic-tests') {
      return <DiagnosticTestsPage />;
    }
    if (currentPath === '/doctors') {
      return <DoctorsPage />;
    }
    if (currentPath === '/blog') {
      return <BlogPage />;
    }
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '');
      return <BlogPostPage slug={slug} />;
    }
    if (currentPath === '/contact-us') {
      return <ContactPage />;
    }
    if (currentPath === '/book-appointment') {
      return <AppointmentPage />;
    }

    // Default fallback to Home
    return <HomePage />;
  };

  if (isAdminRoute) {
    return (
      <div className="min-h-screen font-sans text-slate-900 bg-slate-900 antialiased">
        {renderCurrentPage()}
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-900 bg-slate-50 antialiased selection:bg-teal-500 selection:text-white">
      {/* Top Contact Bar */}
      <TopBar />

      {/* Main Navigation Header */}
      <Header />

      {/* Dynamic Page Content */}
      <main className="flex-grow">
        {renderCurrentPage()}
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Emergency & WhatsApp Contact Hub */}
      <FloatingEmergencyWidget />

      {/* Global Interactive Appointment Modal */}
      <AppointmentModal />
    </div>
  );
};

export default function App() {
  return (
    <RouterProvider>
      <AuthProvider>
        <BlogProvider>
          <AppContent />
        </BlogProvider>
      </AuthProvider>
    </RouterProvider>
  );
}
