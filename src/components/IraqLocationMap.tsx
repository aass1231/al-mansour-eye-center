import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { CLINIC_LOCATION } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';

// Accurate simplified geographic boundary polygon of Iraq
const IRAQ_BOUNDARY_COORDS: [number, number][] = [
  [37.38, 42.36],
  [37.24, 43.46],
  [37.1, 44.78],
  [36.52, 45.05],
  [35.75, 45.95],
  [35.12, 46.15],
  [34.34, 45.65],
  [33.42, 46.08],
  [32.5, 47.34],
  [31.02, 47.72],
  [30.05, 48.55],
  [29.96, 47.92],
  [30.08, 47.42],
  [29.1, 46.55],
  [29.88, 44.7],
  [30.75, 43.1],
  [31.85, 41.35],
  [32.22, 39.2],
  [33.36, 38.79],
  [34.38, 40.98],
  [35.85, 41.28],
  [36.68, 41.82],
  [37.12, 42.32],
];

const BAGHDAD_CENTER: [number, number] = [33.3152, 44.3661];

const MAP_COPY = {
  ar: {
    sectionTitle: 'موقع المركز على الخريطة',
    eyebrow: 'العراق · بغداد · المنصور',
    pinLabel: 'مركز المنصور التخصصي لطب وجراحة العيون',
    addressLine: 'المنصور، حي المتنبي، بغداد، العراق',
    coordsLabel: 'الإحداثيات الجغرافية',
    viewIraq: 'خريطة العراق وبغداد',
    viewBaghdad: 'حي المتنبي · المنصور',
    baghdadBadge: 'بغداد',
    openGoogleMaps: 'إظهار الموقع على خرائط Google',
    mapAria: 'خريطة تفاعلية لموقع مركز المنصور التخصصي لطب وجراحة العيون في بغداد، العراق',
  },
  en: {
    sectionTitle: 'Center Location',
    eyebrow: 'Iraq · Baghdad · Al-Mansour',
    pinLabel: 'Al Mansour Specialized Eye Center',
    addressLine: 'Al-Mansour, Al-Mutanabbi District, Baghdad, Iraq',
    coordsLabel: 'Coordinates',
    viewIraq: 'Iraq & Baghdad Overview',
    viewBaghdad: 'Al-Mansour · Al-Mutanabbi',
    baghdadBadge: 'Baghdad',
    openGoogleMaps: 'Open Location in Google Maps',
    mapAria: 'Interactive map showing Iraq, Baghdad, and Al Mansour Specialized Eye Center exact coordinates',
  },
} as const;

export function IraqLocationMap() {
  const { lang } = useLanguage();
  const copy = MAP_COPY[lang];

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const baghdadLabelRef = useRef<L.Marker | null>(null);

  const [viewMode, setViewMode] = useState<'iraq' | 'almansour'>('iraq');

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || mapInstanceRef.current) return;

    const map = L.map(el, {
      center: [33.15, 44.1],
      zoom: 6,
      minZoom: 5,
      maxZoom: 18,
      zoomControl: true,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    // Iraq geographic border polygon
    L.polygon(IRAQ_BOUNDARY_COORDS, {
      color: '#B69AE8',
      weight: 2,
      opacity: 0.78,
      fillColor: '#492477',
      fillOpacity: 0.14,
      dashArray: '6 4',
    }).addTo(map);

    // Baghdad metropolitan context highlight ring
    L.circle(BAGHDAD_CENTER, {
      radius: 26000,
      color: '#8052C8',
      weight: 1.5,
      opacity: 0.75,
      fillColor: '#8052C8',
      fillOpacity: 0.18,
    }).addTo(map);

    const baghdadMarker = L.marker(BAGHDAD_CENTER, {
      interactive: false,
      icon: L.divIcon({
        className: 'bg-transparent border-0',
        html: '',
        iconSize: [0, 0],
      }),
    }).addTo(map);
    baghdadMarker.bindTooltip(
      `<span dir="${lang === 'ar' ? 'rtl' : 'ltr'}">${copy.baghdadBadge}</span>`,
      {
        permanent: true,
        direction: 'bottom',
        offset: [0, 10],
        className: 'clinic-baghdad-label',
      },
    );
    baghdadLabelRef.current = baghdadMarker;

    // Prominent custom purple/lavender clinic pin
    const clinicPinIcon = L.divIcon({
      className: 'clinic-custom-pin',
      iconSize: [40, 48],
      iconAnchor: [20, 46],
      tooltipAnchor: [0, -44],
      html: `
        <div class="relative flex flex-col items-center">
          <span class="absolute -bottom-1 w-6 h-6 rounded-full bg-[#8052C8]/50 animate-ping"></span>
          <svg width="36" height="44" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg" class="drop-shadow-[0_6px_14px_rgba(16,9,31,0.85)]">
            <path d="M18 2C9.716 2 3 8.716 3 17c0 10.65 13.08 23.11 14.37 24.31a.93.93 0 0 0 1.26 0C19.92 40.11 33 27.65 33 17c0-8.284-6.716-15-15-15Z" fill="#8052C8" stroke="#E7DDF7" stroke-width="2.2"/>
            <circle cx="18" cy="17" r="6.5" fill="#10091F" stroke="#B69AE8" stroke-width="2"/>
            <circle cx="18" cy="17" r="2.6" fill="#E7DDF7"/>
          </svg>
        </div>
      `,
    });

    const clinicMarker = L.marker([CLINIC_LOCATION.lat, CLINIC_LOCATION.lng], {
      icon: clinicPinIcon,
      title: copy.pinLabel,
    }).addTo(map);

    clinicMarker.bindTooltip(
      `<span dir="${lang === 'ar' ? 'rtl' : 'ltr'}">${copy.pinLabel}</span>`,
      {
        permanent: true,
        direction: 'top',
        offset: [0, 0],
        className: 'clinic-leaflet-tooltip',
      },
    );

    clinicMarker.on('click', () => {
      setViewMode('almansour');
      map.flyTo([CLINIC_LOCATION.lat, CLINIC_LOCATION.lng], 15, { duration: 0.9 });
    });

    markerRef.current = clinicMarker;
    mapInstanceRef.current = map;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(el);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
      markerRef.current = null;
      baghdadLabelRef.current = null;
    };
  }, []);

  useEffect(() => {
    const marker = markerRef.current;
    const baghdadMarker = baghdadLabelRef.current;
    const textDir = lang === 'ar' ? 'rtl' : 'ltr';
    if (marker) {
      marker.setTooltipContent(`<span dir="${textDir}">${copy.pinLabel}</span>`);
    }
    if (baghdadMarker) {
      baghdadMarker.setTooltipContent(`<span dir="${textDir}">${copy.baghdadBadge}</span>`);
    }
  }, [lang, copy.pinLabel, copy.baghdadBadge]);

  const switchToIraq = () => {
    setViewMode('iraq');
    mapInstanceRef.current?.flyTo([33.15, 44.1], 6, { duration: 0.9 });
  };

  const switchToAlMansour = () => {
    setViewMode('almansour');
    mapInstanceRef.current?.flyTo([CLINIC_LOCATION.lat, CLINIC_LOCATION.lng], 15, {
      duration: 0.9,
    });
  };

  return (
    <section
      aria-labelledby="clinic-location-heading"
      className="seamless-panel rounded-[22px_44px_20px_38px/34px_20px_42px_22px] sm:rounded-[30px_60px_26px_52px/40px_24px_52px_30px] p-5 sm:p-gutter-xl md:p-10 flex flex-col gap-5 sm:gap-gutter-lg"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex items-start gap-3 sm:gap-gutter-md">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-deep-aubergine/80 border border-lavender-soft/30 p-1.5 shrink-0 flex items-center justify-center overflow-hidden">
            <img
              src={CLINIC_LOCATION.iraqOutlineImg}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-contain invert mix-blend-screen opacity-90"
            />
          </div>
          <div className="flex flex-col gap-1 min-w-0">
            <span className="font-label text-label-sm text-lavender-soft">
              {copy.eyebrow}
            </span>
            <h2
              id="clinic-location-heading"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance"
            >
              {copy.sectionTitle}
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              {copy.addressLine}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={switchToIraq}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-full font-label text-label-sm border transition-colors ${
              viewMode === 'iraq'
                ? 'bg-violet-royal border-lavender-soft/70 text-white'
                : 'bg-deep-aubergine/75 border-dark-outline-variant text-lavender-pale hover:border-lavender-soft/60'
            }`}
          >
            {copy.viewIraq}
          </button>
          <button
            type="button"
            onClick={switchToAlMansour}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-full font-label text-label-sm border transition-colors ${
              viewMode === 'almansour'
                ? 'bg-violet-royal border-lavender-soft/70 text-white'
                : 'bg-deep-aubergine/75 border-dark-outline-variant text-lavender-pale hover:border-lavender-soft/60'
            }`}
          >
            {copy.viewBaghdad}
          </button>
        </div>
      </div>

      {/* Interactive Map Stage */}
      <div className="relative rounded-2xl overflow-hidden border border-lavender-soft/25 shadow-xl bg-dark-surface-container-lowest">
        <div
          ref={mapContainerRef}
          id="clinic-iraq-map"
          role="region"
          aria-label={copy.mapAria}
          className="clinic-leaflet-map w-full h-[300px] xs:h-[330px] sm:h-[380px] lg:h-[430px] z-10"
        />

        {/* Coordinates Context Pill (pointer-events-none so map remains draggable) */}
        <div className="pointer-events-none absolute bottom-7 start-3 z-[400] hidden sm:flex items-center gap-2 rounded-full bg-midnight-purple/92 border border-lavender-soft/35 px-3 py-1.5 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-violet-electric shrink-0" aria-hidden="true" />
          <span className="font-label text-[11px] text-lavender-pale">
            {copy.coordsLabel}:{' '}
            <span dir="ltr" className="tabular-nums text-white">
              {CLINIC_LOCATION.lat}, {CLINIC_LOCATION.lng}
            </span>
          </span>
        </div>
      </div>

      {/* Location Action Button Directly Below Map */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <a
          id="google-maps-location-btn"
          href={CLINIC_LOCATION.googleMapsDirUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-gutter-xl py-2.5 rounded-full bg-gradient-to-r from-violet-royal via-violet-electric to-violet-electric text-white font-label text-label-lg hover:from-violet-electric hover:to-lavender-soft hover:text-midnight-purple transition-all duration-300 shadow-lg shadow-violet-royal/25 text-center"
        >
          <span className="material-symbols-outlined text-lg shrink-0" aria-hidden="true">
            location_on
          </span>
          <span>{copy.openGoogleMaps}</span>
          <span
            className="material-symbols-outlined text-base shrink-0 rtl:rotate-180"
            aria-hidden="true"
          >
            open_in_new
          </span>
        </a>

        <p className="font-label text-label-sm text-dark-on-surface-variant sm:text-end" dir="ltr">
          {CLINIC_LOCATION.lat}° N, {CLINIC_LOCATION.lng}° E · Baghdad, Iraq
        </p>
      </div>
    </section>
  );
}
