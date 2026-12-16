import React, { useEffect, useState } from 'react';
import { CLINIC_IMAGES, CLINIC_PHONES, CLINIC_SOCIALS, PageRoute } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { SeamlessImage } from './SeamlessImage';

interface LayoutProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, query?: string) => void;
  children: React.ReactNode;
  hideHeaderCta?: boolean;
  fullFooter?: boolean;
  noFooter?: boolean;
}

export function Layout({
  currentRoute,
  onNavigate,
  children,
  hideHeaderCta = false,
  fullFooter = false,
  noFooter = false,
}: LayoutProps) {
  const { lang, toggleLang, common } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const handlePointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const panel = target?.closest('.seamless-panel') as HTMLElement | null;
      if (!panel) return;
      const r = panel.getBoundingClientRect();
      panel.style.setProperty('--mx', `${e.clientX - r.left}px`);
      panel.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => document.removeEventListener('pointermove', handlePointerMove);
  }, []);

  const navLinks: { route: PageRoute; label: string }[] = [
    { route: '/', label: common.navHome },
    { route: '/about', label: common.navAbout },
    { route: '/services', label: common.navServices },
    { route: '/surgeries', label: common.navSurgeries },
    { route: '/technology', label: common.navTech },
    { route: '/doctors', label: common.navDoctors },
    { route: '/contact', label: common.navContact },
  ];

  const handleNavClick = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 focus:px-gutter-md focus:py-gutter-sm focus:rounded-full focus:bg-violet-electric focus:text-white font-label text-label-lg"
      >
        {common.skipToMain}
      </a>

      {/* Global Header */}
      <header className="sticky top-0 z-40 bg-dark-surface-dim/85 backdrop-blur-md border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-20 flex items-center justify-between gap-gutter-md">
          <a
            href="#/"
            onClick={(e) => handleNavClick(e, '/')}
            className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-electric rounded"
          >
            <SeamlessImage
              src={CLINIC_IMAGES.logo}
              className="w-11 h-11 object-contain shrink-0"
              fallbackIcon="visibility"
            />
            <div className="flex flex-col">
              <span className="font-label text-label-lg text-dark-on-surface leading-tight whitespace-nowrap">
                {common.brandName}
              </span>
              <span className="font-label text-label-sm text-lavender-soft tracking-wider whitespace-nowrap">
                {common.brandSub}
              </span>
            </div>
          </a>

          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-gutter-lg">
            {navLinks.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={`#${item.route}`}
                  onClick={(e) => handleNavClick(e, item.route)}
                  className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                    isActive
                      ? 'text-lavender-pale border-b-2 border-violet-electric py-1'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              id="lang-toggle"
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center justify-center min-h-[44px] px-gutter-md rounded-full border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-label text-label-lg hover:border-lavender-soft/60 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-electric whitespace-nowrap shrink-0"
            >
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            {!hideHeaderCta && (
              <a
                href="#/appointments"
                onClick={(e) => handleNavClick(e, '/appointments')}
                className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-gutter-lg rounded-full bg-gradient-to-r from-violet-royal via-violet-electric to-violet-electric text-white font-label text-label-lg hover:from-violet-electric hover:to-lavender-soft hover:text-midnight-purple transition-all duration-300 shadow-lg shadow-violet-royal/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-electric whitespace-nowrap shrink-0"
              >
                <span>{common.ctaAppointment}</span>
              </a>
            )}

            <button
              id="mobile-menu-btn"
              type="button"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-lavender-soft/60"
            >
              <span className="material-symbols-outlined">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-dark-surface-container-low border-t border-dark-outline-variant px-gutter-lg py-gutter-lg">
            <nav className="flex flex-col gap-gutter-md">
              {[
                ...navLinks,
                { route: '/patient-guide' as PageRoute, label: common.navGuide },
                { route: '/faq' as PageRoute, label: common.navFaq },
              ].map((item) => (
                <a
                  key={item.route}
                  href={`#${item.route}`}
                  onClick={(e) => handleNavClick(e, item.route)}
                  className={`font-label text-label-lg py-2 ${
                    currentRoute === item.route ? 'text-lavender-pale' : 'text-dark-on-surface'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#/appointments"
                onClick={(e) => handleNavClick(e, '/appointments')}
                className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg rounded-full bg-gradient-to-r from-violet-royal via-violet-electric to-violet-electric text-white font-label text-label-lg mt-2"
              >
                {common.ctaAppointment}
              </a>
            </nav>
          </div>
        )}
      </header>

      <div id="main-content" className="flex-1 relative">
        {children}
      </div>

      {/* Global Footer */}
      {!noFooter && (
        fullFooter ? (
          <footer className="relative z-10 bg-dark-surface-dim border-t border-dark-outline-variant py-section">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <SeamlessImage
                    src={CLINIC_IMAGES.logo}
                    className="w-10 h-10 object-contain shrink-0"
                    fallbackIcon="visibility"
                  />
                  <span className="font-title text-title-lg text-dark-on-surface">
                    {common.fullCenterName}
                  </span>
                </div>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {common.verifiedLocation}
                </p>
                <div className="flex items-center gap-gutter-md">
                  <a
                    href={CLINIC_SOCIALS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-lg text-lavender-soft hover:text-lavender-pale hover:underline"
                  >
                    Instagram
                  </a>
                  <a
                    href={CLINIC_SOCIALS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-lg text-lavender-soft hover:text-lavender-pale hover:underline"
                  >
                    Facebook
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-lavender-soft">
                  {common.footerPages}
                </span>
                <a
                  href="#/about"
                  onClick={(e) => handleNavClick(e, '/about')}
                  className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface"
                >
                  {common.navAbout}
                </a>
                <a
                  href="#/services"
                  onClick={(e) => handleNavClick(e, '/services')}
                  className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface"
                >
                  {common.navServices}
                </a>
                <a
                  href="#/surgeries"
                  onClick={(e) => handleNavClick(e, '/surgeries')}
                  className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface"
                >
                  {common.navSurgeries}
                </a>
                <a
                  href="#/technology"
                  onClick={(e) => handleNavClick(e, '/technology')}
                  className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface"
                >
                  {common.navTech}
                </a>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-lavender-soft">
                  {common.footerPatient}
                </span>
                <a
                  href="#/doctors"
                  onClick={(e) => handleNavClick(e, '/doctors')}
                  className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface"
                >
                  {common.navDoctors}
                </a>
                <a
                  href="#/patient-guide"
                  onClick={(e) => handleNavClick(e, '/patient-guide')}
                  className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface"
                >
                  {common.navGuide}
                </a>
                <a
                  href="#/faq"
                  onClick={(e) => handleNavClick(e, '/faq')}
                  className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface"
                >
                  {common.navFaq}
                </a>
                <a
                  href="#/appointments"
                  onClick={(e) => handleNavClick(e, '/appointments')}
                  className="font-body text-body-md text-lavender-soft hover:text-lavender-pale hover:underline"
                >
                  {common.ctaAppointment}
                </a>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-lavender-soft">
                  {common.footerPhones}
                </span>
                {CLINIC_PHONES.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    dir="ltr"
                    className="font-label text-label-lg text-dark-on-surface hover:text-lavender-pale tabular-nums self-start"
                  >
                    {phone}
                  </a>
                ))}
                <p className="font-body text-body-md text-dark-on-surface-variant mt-2">
                  {common.footerDisclaimer}
                </p>
              </div>
            </div>
          </footer>
        ) : (
          <footer className="relative z-10 bg-dark-surface-dim/90 border-t border-dark-outline-variant py-section">
            <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
              <div className="flex items-center gap-gutter-sm">
                <SeamlessImage
                  src={CLINIC_IMAGES.logo}
                  className="w-10 h-10 object-contain shrink-0"
                  fallbackIcon="visibility"
                />
                <div>
                  <p className="font-title text-title-lg text-dark-on-surface">
                    {common.fullCenterName}
                  </p>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {common.verifiedLocation}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-gutter-lg">
                {CLINIC_PHONES.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    dir="ltr"
                    className="font-label text-label-lg text-lavender-soft hover:text-lavender-pale tabular-nums"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>
          </footer>
        )
      )}
    </div>
  );
}
