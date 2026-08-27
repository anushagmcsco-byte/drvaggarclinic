import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ROUTE_METADATA, BLOG_POSTS, SERVICES, DOCTORS } from '../data/siteData';

interface RouterContextType {
  currentPath: string;
  navigate: (path: string) => void;
  openAppointmentModal: (defaultDoctor?: string, defaultService?: string) => void;
  isAppointmentModalOpen: boolean;
  closeAppointmentModal: () => void;
  modalDefaultDoctor: string;
  modalDefaultService: string;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

export const RouterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname || '/';
      return path === '' ? '/' : path;
    }
    return '/';
  });

  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [modalDefaultDoctor, setModalDefaultDoctor] = useState('');
  const [modalDefaultService, setModalDefaultService] = useState('');

  const navigate = (path: string) => {
    if (path === currentPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Dynamic document title and SEO update
  useEffect(() => {
    let title = "Dr. Vaggar Hospital | Heart & Kidney Care Centre, Vijayapura";
    let description = "Dr. Vaggar Hospital (Dr Vaggar Clinic) is a specialized Heart and Kidney Hospital in Vijayapura, Karnataka.";
    let keywords = "Dr Vaggar Hospital, Heart Hospital Vijayapura, Kidney Hospital Vijayapura, Cardiologist, Nephrologist";
    let canonical = `https://drvaggarhospital.com${currentPath}`;

    // Check predefined route meta
    if (ROUTE_METADATA[currentPath]) {
      title = ROUTE_METADATA[currentPath].title;
      description = ROUTE_METADATA[currentPath].description;
      keywords = ROUTE_METADATA[currentPath].keywords;
      canonical = ROUTE_METADATA[currentPath].canonical;
    } else if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '').replace(/\/$/, '');
      const post = BLOG_POSTS.find(p => p.slug === slug);
      if (post) {
        title = `${post.title} | Dr. Vaggar Hospital Blog`;
        description = post.excerpt;
        keywords = `${post.tags.join(', ')}, Dr Vaggar Hospital Blog, Vijayapura Medical Insights`;
      }
    } else if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '').replace(/\/$/, '');
      const srv = SERVICES.find(s => s.slug === slug);
      if (srv) {
        title = `${srv.title} | Dr. Vaggar Hospital Vijayapura`;
        description = srv.shortDescription;
      }
    } else if (currentPath.startsWith('/doctors/')) {
      const docId = currentPath.replace('/doctors/', '').replace(/\/$/, '');
      const doc = DOCTORS.find(d => d.id === docId);
      if (doc) {
        title = `${doc.name} - ${doc.designation} | Dr. Vaggar Hospital`;
        description = `${doc.name} (${doc.qualifications}) - ${doc.designation} at Dr. Vaggar Hospital, Vijayapura.`;
      }
    }

    document.title = title;

    // Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // Update OpenGraph tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', canonical);

    // Update Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonical);

  }, [currentPath]);

  const openAppointmentModal = (defaultDoctor?: string, defaultService?: string) => {
    setModalDefaultDoctor(defaultDoctor || '');
    setModalDefaultService(defaultService || '');
    setIsAppointmentModalOpen(true);
  };

  const closeAppointmentModal = () => {
    setIsAppointmentModalOpen(false);
  };

  return (
    <RouterContext.Provider
      value={{
        currentPath,
        navigate,
        openAppointmentModal,
        isAppointmentModalOpen,
        closeAppointmentModal,
        modalDefaultDoctor,
        modalDefaultService,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = (): RouterContextType => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
};
