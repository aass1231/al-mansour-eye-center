import React, { useEffect, useState } from 'react';
import { CLINIC_IMAGES, CLINIC_PHONES, CLINIC_SOCIALS, PageRoute } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { SeamlessImage } from './SeamlessImage';
import { CinematicBackdrop } from './CinematicBackdrop';

interface LayoutProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, query?: string) => void;
  children: React.ReactNode;
  backdropOpacity?: number;
  deferBackdropMedia?: boolean;
  hideHeaderCta?: boolean;
  fullFooter?: boolean;
  noFooter?: boolean;
}

export function Layout({
  currentRoute,
  onNavigate,
  children,
  backdropOpacity = 1,
  deferBackdropMedia = false,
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
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <CinematicBackdrop opacity={backdropOpacity} deferMedia={deferBackdropMedia} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 focus:px-gutter-md focus:py-gutter-sm focus:rounded-full focus:bg-violet-electric focus:text-white font-label text-label-lg"
      >
        {common.skipToMain}
      </a>

      {/* Global Header */}
      <header className="sticky top-0 z-40 bg-dark-surface-dim/85 backdrop-blur-md border-b border-dark-outline-variant">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-3 sm:px-gutter-md md:px-gutter-lg h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-gutter-md">
          <a
            href="#/"
            onClick={(e) => handleNavClick(e, '/')}
            className="flex items-center gap-2 sm:gap-gutter-sm min-w-0 shrink focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-electric rounded"
          >
            <SeamlessImage
              src={CLINIC_IMAGES.logo}
              className="w-9 h-9 sm:w-11 sm:h-11 object-contain shrink-0"
              fallbackIcon="visibility"
              priority
            />
            <div className="flex flex-col min-w-0">
              <span className="font-label text-[13px] sm:text-label-lg text-dark-on-surface leading-tight truncate max-w-[126px] xs:max-w-[170px] sm:max-w-none">
                {common.brandName}
              </span>
              <span className="font-label text-[10px] sm:text-label-sm text-lavender-soft tracking-wide sm:tracking-wider truncate max-w-[126px] xs:max-w-[170px] sm:max-w-[230px] lg:max-w-[185px] xl:max-w-none">
                {common.brandSub}
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-3.5 xl:gap-gutter-lg"
          >
            {navLinks.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={`#${item.route}`}
                  onClick={(e) => handleNavClick(e, item.route)}
                  className={`font-label text-[13px] xl:text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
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

          <div className="flex items-center gap-1.5 sm:gap-gutter-sm shrink-0">
            <button
              id="lang-toggle"
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center justify-center min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-gutter-md rounded-full border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-label text-[12px] sm:text-label-lg hover:border-lavender-soft/60 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-electric whitespace-nowrap shrink-0"
            >
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            {!hideHeaderCta && (
              <a
                href="#/appointments"
                onClick={(e) => handleNavClick(e, '/appointments')}
                className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-gutter-md xl:px-gutter-lg rounded-full bg-gradient-to-r from-violet-royal via-violet-electric to-violet-electric text-white font-label text-[13px] xl:text-label-lg hover:from-violet-electric hover:to-lavender-soft hover:text-midnight-purple transition-all duration-300 shadow-lg shadow-violet-royal/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-electric whitespace-nowrap shrink-0"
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
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-lavender-soft/60 shrink-0"
            >
              <span className="material-symbols-outlined">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-dark-surface-container-low/98 border-t border-dark-outline-variant px-4 sm:px-gutter-lg py-gutter-md max-h-[calc(100dvh-4rem)] overflow-y-auto">
            <div className="flex items-center gap-gutter-sm pb-3 mb-3 border-b border-dark-outline-variant/60">
              <SeamlessImage
                src={CLINIC_IMAGES.logo}
                className="w-8 h-8 object-contain shrink-0"
                fallbackIcon="visibility"
                priority
              />
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-lg text-dark-on-surface leading-tight truncate">
                  {common.brandName}
                </span>
                <span className="font-label text-label-sm text-lavender-soft truncate">
                  {common.brandSub}
                </span>
              </div>
            </div>
            <nav aria-label="Mobile Navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-x-gutter-lg sm:gap-y-2">
              {[
                ...navLinks,
                { route: '/patient-guide' as PageRoute, label: common.navGuide },
                { route: '/faq' as PageRoute, label: common.navFaq },
              ].map((item) => (
                <a
                  key={item.route}
                  href={`#${item.route}`}
                  onClick={(e) => handleNavClick(e, item.route)}
                  className={`font-label text-label-lg min-h-[44px] px-3 rounded-xl flex items-center transition-colors ${
                    currentRoute === item.route
                      ? 'text-lavender-pale bg-violet-royal/30'
                      : 'text-dark-on-surface hover:bg-dark-surface-container'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 pt-3 border-t border-dark-outline-variant/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <a
                href="#/appointments"
                onClick={(e) => handleNavClick(e, '/appointments')}
                className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg rounded-full bg-gradient-to-r from-violet-royal via-violet-electric to-violet-electric text-white font-label text-label-lg whitespace-nowrap"
              >
                {common.ctaAppointment}
              </a>
              <div className="flex flex-wrap items-center gap-3 px-1">
                {CLINIC_PHONES.slice(0, 2).map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    dir="ltr"
                    className="font-label text-label-sm text-lavender-soft hover:text-lavender-pale tabular-nums min-h-[36px] inline-flex items-center"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <div id="main-content" className="flex-1 relative z-10">
        {children}
      </div>

      {/* Global Footer */}
      {!noFooter && (
        fullFooter ? (
          <footer className="relative z-10 bg-dark-surface-dim border-t border-dark-outline-variant py-section">
            <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-gutter-md md:px-gutter-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-gutter-xl">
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
                    className="font-label text-label-lg text-lavender-soft hover:text-lavender-pale hover:underline min-h-[40px] inline-flex items-center"
                  >
                    Instagram
                  </a>
                  <a
                    href={CLINIC_SOCIALS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-lg text-lavender-soft hover:text-lavender-pale hover:underline min-h-[40px] inline-flex items-center"
                  >
                    Facebook
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-lavender-soft mb-1">
                  {common.footerPages}
                </span>
                <a
                  href="#/about"
                  onClick={(e) => handleNavClick(e, '/about')}
                  className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface py-1"
                >
                  {common.navAbout}
                </a>
                <a
                  href="#/services"
                  onClick={(e) => handleNavClick(e, '/services')}
                  className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface py-1"
                >
                  {common.navServices}
                </a>
                <a
                  href="#/surgeries"
                  onClick={(e) => handleNavClick(e, '/surgeries')}
                  className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface py-1"
                >
                  {common.navSurgeries}
                </a>
                <a
                  href="#/technology"
                  onClick={(e) => handleNavClick(e, '/technology')}
                  className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface py-1"
                >
                  {common.navTech}
                </a>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-lavender-soft mb-1">
                  {common.footerPatient}
                </span>
                <a
                  href="#/doctors"
                  onClick={(e) => handleNavClick(e, '/doctors')}
                  className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface py-1"
                >
                  {common.navDoctors}
                </a>
                <a
                  href="#/patient-guide"
                  onClick={(e) => handleNavClick(e, '/patient-guide')}
                  className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface py-1"
                >
                  {common.navGuide}
                </a>
                <a
                  href="#/faq"
                  onClick={(e) => handleNavClick(e, '/faq')}
                  className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-on-surface py-1"
                >
                  {common.navFaq}
                </a>
                <a
                  href="#/appointments"
                  onClick={(e) => handleNavClick(e, '/appointments')}
                  className="font-body text-body-md text-lavender-soft hover:text-lavender-pale hover:underline py-1"
                >
                  {common.ctaAppointment}
                </a>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-lavender-soft mb-1">
                  {common.footerPhones}
                </span>
                {CLINIC_PHONES.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    dir="ltr"
                    className="font-label text-label-lg text-dark-on-surface hover:text-lavender-pale tabular-nums self-start py-1"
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
            <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-4 sm:px-gutter-md md:px-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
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
              <div className="flex flex-wrap gap-4 sm:gap-gutter-lg">
                {CLINIC_PHONES.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    dir="ltr"
                    className="font-label text-label-lg text-lavender-soft hover:text-lavender-pale tabular-nums min-h-[40px] inline-flex items-center"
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
