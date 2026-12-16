import { useEffect, useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Layout } from './components/Layout';
import { PageRoute } from './data/clinicData';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { SurgeriesPage } from './pages/SurgeriesPage';
import { TechnologyPage } from './pages/TechnologyPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { PatientGuidePage } from './pages/PatientGuidePage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { AppointmentPage } from './pages/AppointmentPage';

const VALID_ROUTES = new Set<PageRoute>([
  '/',
  '/about',
  '/services',
  '/surgeries',
  '/technology',
  '/doctors',
  '/patient-guide',
  '/faq',
  '/contact',
  '/appointments',
]);

// Normalized base path prefix without trailing slash ('' for '/', '/al-mansour-eye-center' for GH Pages)
const RAW_BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

function stripBasePrefix(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (RAW_BASE && (clean === RAW_BASE || clean.startsWith(`${RAW_BASE}/`))) {
    const stripped = clean.slice(RAW_BASE.length) || '/';
    return stripped.startsWith('/') ? stripped : `/${stripped}`;
  }
  return clean;
}

function parseRouteFromLocation(): { route: PageRoute; serviceParam?: string; categoryParam?: string } {
  // Support both hash routes (#/about?service=...) and base-prefixed pathnames (/al-mansour-eye-center/about)
  const hash = window.location.hash;
  if (hash.startsWith('#/')) {
    const [rawPath, rawSearch] = hash.slice(1).split('?');
    const normalizedHash = rawPath.replace(/\/+$/, '') || '/';
    const route = VALID_ROUTES.has(normalizedHash as PageRoute)
      ? (normalizedHash as PageRoute)
      : '/';
    const params = new URLSearchParams(rawSearch || '');
    return {
      route,
      serviceParam: params.get('service') || undefined,
      categoryParam: params.get('category') || undefined,
    };
  }

  const relativePath = stripBasePrefix(window.location.pathname);
  const route = VALID_ROUTES.has(relativePath as PageRoute) ? (relativePath as PageRoute) : '/';
  const params = new URLSearchParams(window.location.search);
  return {
    route,
    serviceParam: params.get('service') || undefined,
    categoryParam: params.get('category') || undefined,
  };
}

const PAGE_TITLES: Record<PageRoute, { ar: string; en: string }> = {
  '/': {
    ar: 'مركز المنصور التخصصي لطب وجراحة العيون | المنصور، بغداد',
    en: 'Al Mansour Specialized Eye Center | Al Mansour, Baghdad',
  },
  '/about': {
    ar: 'عن المركز | مركز المنصور التخصصي لطب وجراحة العيون',
    en: 'About the Center | Al Mansour Specialized Eye Center',
  },
  '/services': {
    ar: 'الخدمات الطبية | مركز المنصور التخصصي لطب وجراحة العيون',
    en: 'Medical Services | Al Mansour Specialized Eye Center',
  },
  '/surgeries': {
    ar: 'العمليات الجراحية للعين | مركز المنصور التخصصي للعيون',
    en: 'Eye Surgeries | Al Mansour Specialized Eye Center',
  },
  '/technology': {
    ar: 'التقنيات الطبية وتصحيح البصر | مركز المنصور التخصصي للعيون',
    en: 'Medical Technology | Al Mansour Specialized Eye Center',
  },
  '/doctors': {
    ar: 'الأطباء والكادر الطبي | مركز المنصور التخصصي للعيون',
    en: 'Our Specialists | Al Mansour Specialized Eye Center',
  },
  '/patient-guide': {
    ar: 'دليل المريض | مركز المنصور التخصصي لطب وجراحة العيون',
    en: 'Patient Guide | Al Mansour Specialized Eye Center',
  },
  '/faq': {
    ar: 'الأسئلة الشائعة | مركز المنصور التخصصي لطب وجراحة العيون',
    en: 'FAQ | Al Mansour Specialized Eye Center',
  },
  '/contact': {
    ar: 'اتصل بنا | مركز المنصور التخصصي لطب وجراحة العيون',
    en: 'Contact Us | Al Mansour Specialized Eye Center',
  },
  '/appointments': {
    ar: 'طلب موعد | مركز المنصور التخصصي لطب وجراحة العيون',
    en: 'Request Appointment | Al Mansour Specialized Eye Center',
  },
};

function AppShell() {
  const { lang } = useLanguage();
  const [locationState, setLocationState] = useState(parseRouteFromLocation);
  const [homeBackdropOpacity, setHomeBackdropOpacity] = useState(0);

  useEffect(() => {
    const onPopState = () => setLocationState(parseRouteFromLocation());
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[locationState.route][lang];
  }, [locationState.route, lang]);

  const navigate = (route: PageRoute, query?: string) => {
    const baseTarget = route === '/' ? `${RAW_BASE}/` : `${RAW_BASE}${route}`;
    const url = query ? `${baseTarget}?${query}` : baseTarget;
    window.history.pushState({}, '', url);
    if (route === '/') {
      setHomeBackdropOpacity(0);
    }
    const params = new URLSearchParams(query || '');
    setLocationState({
      route,
      serviceParam: params.get('service') || undefined,
      categoryParam: params.get('category') || undefined,
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const renderPage = () => {
    switch (locationState.route) {
      case '/':
        return (
          <HomePage
            onNavigate={navigate}
            onBackdropOpacityChange={setHomeBackdropOpacity}
          />
        );
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/services':
        return (
          <ServicesPage
            onNavigate={navigate}
            initialCategory={locationState.categoryParam}
          />
        );
      case '/surgeries':
        return <SurgeriesPage onNavigate={navigate} />;
      case '/technology':
        return <TechnologyPage />;
      case '/doctors':
        return <DoctorsPage />;
      case '/patient-guide':
        return <PatientGuidePage />;
      case '/faq':
        return <FaqPage />;
      case '/contact':
        return <ContactPage onNavigate={navigate} />;
      case '/appointments':
        return <AppointmentPage initialService={locationState.serviceParam} />;
    }
  };

  const isHome = locationState.route === '/';
  const isAppointments = locationState.route === '/appointments';

  return (
    <Layout
      currentRoute={locationState.route}
      onNavigate={navigate}
      backdropOpacity={isHome ? homeBackdropOpacity : 1}
      hideHeaderCta={isAppointments}
      fullFooter={isHome}
      noFooter={isAppointments}
    >
      {renderPage()}
    </Layout>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
