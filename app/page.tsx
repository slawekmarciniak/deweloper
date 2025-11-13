'use client';

import React, { useEffect, useState, FormEvent } from 'react';

type ApartmentStatus = 'available' | 'reserved' | 'sold';

interface PriceChange {
  date: string;
  previousPrice: number;
}

interface Apartment {
  id: string;
  building: string;
  floor: number;
  rooms: number;
  area: number;
  hasBalcony?: boolean;
  hasGarden?: boolean;
  price: number;
  status: ApartmentStatus;
  lastPriceChange?: PriceChange;
}

interface HeroImage {
  url: string;
  alt: string;
}

interface DeveloperSiteConfig {
  developer: {
    name: string;
    legalName: string;
    address: string;
    nip: string;
    krs?: string;
    privacyPolicyUrl: string;
  };
  investment: {
    name: string;
    city: string;
    address: string;
    shortTagline: string;
    description: string;
    completionInfo: string;
    extraBullets: string[];
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    images: HeroImage[];
    highlightStats: {
      label: string;
      value: string;
    }[];
  };
  apartments: {
    title: string;
    subtitle: string;
    legalNote: string;
    dataLastUpdate: string;
    items: Apartment[];
  };
  contact: {
    sectionTitle: string;
    sectionSubtitle: string;
    salesOfficeName: string;
    address: string;
    phone: string;
    email: string;
    openingHours: string;
    mapLink?: string;
  };
}

/**
 * PROSTE „GLOBALNE” KOLORY / KLASY
 * (łatwe do wyniesienia do osobnego theme/configu)
 */

const COLOR_PAGE_BG = 'bg-slate-800';
const COLOR_PAGE_TEXT = 'text-slate-50';

const COLOR_HEADER_BG = 'bg-slate-800/80';
const COLOR_HEADER_BORDER = 'border-slate-700/60';

const COLOR_CARD_BG = 'bg-slate-800/80';
const COLOR_CARD_BORDER = 'border-slate-700/70';

const COLOR_TABLE_BG = 'bg-slate-900/80';
const COLOR_TABLE_HEADER_BG = 'bg-slate-900/90';
const COLOR_TABLE_ROW_EVEN = 'bg-slate-900/60';
const COLOR_TABLE_ROW_ODD = 'bg-slate-800/60';

const COLOR_FOOTER_BG = 'bg-slate-900/90';
const COLOR_FOOTER_BORDER = 'border-slate-700/60';

const GRADIENT_OVERLAY =
  'bg-[radial-gradient(circle_at_top,_#64748b33,_transparent_60%),radial-gradient(circle_at_bottom,_#0f172a66,_transparent_55%)]';

// generyczny, spokojny „primary” (zielony, ale bez agresywnego glow / ruchu)
const primaryButtonClass =
  'inline-flex items-center justify-center rounded-full bg-emerald-400 px-5 py-2 text-sm font-semibold text-slate-900 shadow-md shadow-emerald-500/15 transition hover:bg-emerald-300';

const smallPrimaryButtonClass =
  'inline-flex items-center justify-center rounded-full bg-emerald-400 px-4 py-1.5 text-xs font-semibold text-slate-900 shadow-md shadow-emerald-500/15 transition hover:bg-emerald-300';

const SITE_CONFIG: DeveloperSiteConfig = {
  developer: {
    name: 'NovaDom Development',
    legalName: 'NovaDom Development Sp. z o.o.',
    address: 'ul. Przykładowa 10, 00-000 Warszawa',
    nip: '525-000-00-00',
    krs: '0000123456',
    privacyPolicyUrl: '/polityka-prywatnosci',
  },
  investment: {
    name: 'Osiedle Zielone Tarasy',
    city: 'Warszawa',
    address: 'ul. Słoneczna 12',
    shortTagline: 'Nowoczesne osiedle z widokiem na zieleń i miasto.',
    description:
      'Osiedle Zielone Tarasy to kameralna inwestycja w zielonej części Warszawy. Przemyślana architektura, duże przeszklenia oraz funkcjonalne układy mieszkań sprawiają, że jest to idealne miejsce zarówno dla młodych par, jak i rodzin z dziećmi.',
    completionInfo: 'Planowany termin ukończenia: IV kwartał 2026 r.',
    extraBullets: [
      'Miejsca postojowe w garażu podziemnym',
      'Zielone patio z placem zabaw',
      'Lokale usługowe na parterze',
      'Standard deweloperski z możliwością wykończenia pod klucz',
    ],
  },
  hero: {
    badge: 'Nowa inwestycja w sprzedaży',
    title: 'Mieszkania zaprojektowane z myślą o codziennym komforcie.',
    subtitle:
      'Wybierz swoje nowe mieszkanie w kameralnym osiedlu zlokalizowanym w doskonale skomunikowanej części miasta.',
    images: [
      {
        url: 'https://images.pexels.com/photos/6969868/pexels-photo-6969868.jpeg',
        alt: 'Nowoczesny budynek mieszkalny o zachodzie słońca',
      },
      {
        url: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
        alt: 'Panorama nowoczesnego osiedla z zielenią',
      },
      {
        url: 'https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg',
        alt: 'Widok z balkonu na miasto i zieleń',
      },
    ],
    highlightStats: [
      { label: 'Dostępne mieszkania', value: '18' },
      { label: 'Metraże', value: '32–95 m²' },
      { label: 'Pokoje', value: '1–4' },
    ],
  },
  apartments: {
    title: 'Aktualne mieszkania w ofercie',
    subtitle:
      'Poniżej prezentujemy listę dostępnych mieszkań wraz z aktualnymi cenami i informacją o ostatniej zmianie w okresie ostatnich 30 miesięcy.',
    legalNote:
      'Przedstawione dane mają charakter informacyjny i nie stanowią oferty w rozumieniu Kodeksu cywilnego. Dostępność lokali oraz ceny mogą ulec zmianie. Szczegółowe informacje dostępne są w biurze sprzedaży dewelopera.',
    dataLastUpdate: '2025-10-15',
    items: [
      {
        id: 'A.1.03',
        building: 'A',
        floor: 1,
        rooms: 2,
        area: 42.5,
        hasBalcony: true,
        price: 565000,
        status: 'available',
        lastPriceChange: {
          date: '2025-09-20',
          previousPrice: 555000,
        },
      },
      {
        id: 'A.2.07',
        building: 'A',
        floor: 2,
        rooms: 3,
        area: 61.2,
        hasBalcony: true,
        price: 789000,
        status: 'available',
        lastPriceChange: {
          date: '2025-08-10',
          previousPrice: 779000,
        },
      },
      {
        id: 'B.0.02',
        building: 'B',
        floor: 0,
        rooms: 2,
        area: 47.9,
        hasGarden: true,
        price: 615000,
        status: 'reserved',
        lastPriceChange: {
          date: '2025-07-05',
          previousPrice: 599000,
        },
      },
      {
        id: 'B.3.11',
        building: 'B',
        floor: 3,
        rooms: 4,
        area: 88.3,
        hasBalcony: true,
        price: 1159000,
        status: 'available',
        lastPriceChange: {
          date: '2025-06-18',
          previousPrice: 1129000,
        },
      },
      {
        id: 'C.1.04',
        building: 'C',
        floor: 1,
        rooms: 1,
        area: 31.7,
        hasBalcony: true,
        price: 429000,
        status: 'sold',
        lastPriceChange: {
          date: '2025-04-02',
          previousPrice: 419000,
        },
      },
    ],
  },
  contact: {
    sectionTitle: 'Skontaktuj się z biurem sprzedaży',
    sectionSubtitle:
      'Chcesz poznać szczegóły oferty, sprawdzić aktualną dostępność mieszkań lub umówić spotkanie? Zostaw nam wiadomość lub zadzwoń.',
    salesOfficeName: 'Biuro Sprzedaży NovaDom',
    address: 'ul. Przykładowa 10, 00-000 Warszawa',
    phone: '+48 600 000 000',
    email: 'sprzedaz@novadom.pl',
    openingHours: 'Poniedziałek–Piątek: 9:00–18:00, Sobota: 10:00–14:00',
    mapLink: 'https://goo.gl/maps/',
  },
};

const formatCurrency = (value: number): string =>
  new Intl.NumberFormat('pl-PL', {
    style: 'currency',
    currency: 'PLN',
    maximumFractionDigits: 0,
  }).format(value);

const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString('pl-PL');

const getStatusLabel = (
  status: ApartmentStatus
): { label: string; className: string } => {
  switch (status) {
    case 'available':
      return {
        label: 'Dostępne',
        className:
          'bg-emerald-500/10 text-emerald-600 border-emerald-500/30',
      };
    case 'reserved':
      return {
        label: 'Zarezerwowane',
        className: 'bg-amber-500/10 text-amber-600 border-amber-500/30',
      };
    case 'sold':
      return {
        label: 'Sprzedane',
        className: 'bg-rose-500/10 text-rose-600 border-rose-500/30',
      };
  }
};

const DeveloperOfferPage: React.FC = () => {
  const { hero, investment, apartments, contact, developer } = SITE_CONFIG;

  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('hero');

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!hero.images.length) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % hero.images.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [hero.images.length]);

  useEffect(() => {
    const sectionIds = ['hero', 'investment', 'apartments', 'contact'];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!formState.name || !formState.email || !formState.message) {
      setFormError('Uzupełnij wszystkie pola, aby wysłać wiadomość.');
      return;
    }
    console.log('Formularz kontaktowy:', formState);
    setFormSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <div className={`min-h-screen ${COLOR_PAGE_BG} ${COLOR_PAGE_TEXT}`}>
      <div className={`pointer-events-none fixed inset-0 -z-10 ${GRADIENT_OVERLAY}`} />

      <header
        className={`sticky top-0 z-40 border-b ${COLOR_HEADER_BORDER} ${COLOR_HEADER_BG} backdrop-blur`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div
            className="flex cursor-pointer items-center gap-2"
            onClick={() => scrollToSection('hero')}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 ring-1 ring-emerald-400/40">
              <span className="text-sm font-semibold text-emerald-300">
                ND
              </span>
            </div>
            <div className="leading-tight">
              <div className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-300">
                {investment.city}
              </div>
              <div className="text-sm font-semibold text-slate-50">
                {investment.name}
              </div>
            </div>
          </div>

          <nav className="hidden gap-6 text-sm md:flex">
            {[
              { id: 'investment', label: 'Inwestycja' },
              { id: 'apartments', label: 'Mieszkania' },
              { id: 'contact', label: 'Kontakt' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-1 text-sm transition ${
                  activeSection === item.id
                    ? 'text-emerald-300'
                    : 'text-slate-300 hover:text-emerald-200'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
                )}
              </button>
            ))}
          </nav>

          <button
            onClick={() => scrollToSection('contact')}
            className={`hidden md:inline-flex ${smallPrimaryButtonClass}`}
          >
            Umów spotkanie
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16">
        {/* HERO */}
        <section
          id="hero"
          className="grid gap-10 py-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)] md:py-16"
        >
          <div className="flex flex-col justify-center gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-emerald-200">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              {hero.badge}
            </span>

            <h1 className="text-balance text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
              {hero.title}
            </h1>
            <p className="max-w-xl text-sm text-slate-200 sm:text-base">
              {hero.subtitle}
            </p>

            <div className="mt-2 flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection('apartments')}
                className={primaryButtonClass}
              >
                Zobacz dostępne mieszkania
              </button>
              <button
                onClick={() => scrollToSection('investment')}
                className="rounded-full border border-slate-600 px-5 py-2 text-sm font-semibold text-slate-50 transition hover:border-emerald-400/60 hover:bg-white/5"
              >
                Poznaj inwestycję
              </button>
            </div>

            <dl
              className={`mt-4 grid grid-cols-3 gap-3 rounded-2xl border ${COLOR_CARD_BORDER} ${COLOR_CARD_BG} p-3 text-xs sm:text-sm`}
            >
              {hero.highlightStats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5">
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                    {stat.label}
                  </dt>
                  <dd className="text-base font-semibold text-slate-50 sm:text-lg">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            className={`relative h-[260px] overflow-hidden rounded-3xl border ${COLOR_CARD_BORDER} ${COLOR_CARD_BG} shadow-2xl shadow-black/40 sm:h-[320px] md:h-[380px]`}
          >
            {hero.images.map((image, index) => (
              <div
                key={image.url}
                className={`absolute inset-0 transform transition-all duration-700 ease-out ${
                  index === currentSlide
                    ? 'translate-x-0 opacity-100'
                    : 'translate-x-4 opacity-0'
                }`}
              >
                <div className="relative h-full w-full overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-slate-900/0" />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 px-4 pb-4">
                    <div className="max-w-[70%]">
                      <p className="line-clamp-2 text-xs text-slate-100/90">
                        {image.alt}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      {hero.images.map((_, dotIndex) => (
                        <span
                          key={dotIndex}
                          className={`h-1.5 rounded-full transition-all ${
                            dotIndex === currentSlide
                              ? 'w-4 bg-emerald-400'
                              : 'w-1.5 bg-slate-500'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="pointer-events-none absolute left-4 top-4 flex flex-col gap-1 rounded-2xl bg-slate-900/90 px-3 py-2 text-[11px] text-slate-200 shadow-lg shadow-black/40 ring-1 ring-white/10">
              <span className="font-semibold">{investment.name}</span>
              <span className="text-slate-400">{investment.address}</span>
            </div>
          </div>
        </section>

        {/* INVESTMENT */}
        <section id="investment" className="scroll-mt-24 py-10 md:py-14">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div className="space-y-5">
              <h2 className="text-2xl font-semibold md:text-3xl">
                {investment.name}
              </h2>
              <p className="text-sm font-medium text-emerald-300">
                {investment.shortTagline}
              </p>
              <p className="text-sm text-slate-200 sm:text-base">
                {investment.description}
              </p>
              <p className="text-sm text-slate-300">
                {investment.completionInfo}
              </p>

              <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-slate-200 sm:grid-cols-2">
                {investment.extraBullets.map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-2 rounded-xl border ${COLOR_CARD_BORDER} ${COLOR_CARD_BG} px-3 py-2`}
                  >
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-[11px] text-emerald-300">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-100">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                  Lokalizacja
                </p>
                <p className="mt-1 font-medium text-slate-50">
                  {investment.city}, {investment.address}
                </p>
                <p className="mt-2 text-xs text-emerald-100/90">
                  Doskonałe połączenie z centrum miasta, w sąsiedztwie terenów
                  zielonych, szkół, przedszkoli oraz infrastruktury
                  handlowo-usługowej.
                </p>
              </div>

              <div
                className={`rounded-2xl border ${COLOR_CARD_BORDER} ${COLOR_CARD_BG} p-4 text-xs text-slate-300`}
              >
                <p className="font-semibold text-slate-100">
                  Dlaczego warto rozważyć tę inwestycję?
                </p>
                <p className="mt-2">
                  Przemyślane układy mieszkań, atrakcyjna lokalizacja oraz
                  wysoki standard części wspólnych sprawiają, że jest to
                  inwestycja przyjazna zarówno do życia, jak i jako lokata
                  kapitału pod wynajem.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* APARTMENTS */}
        <section id="apartments" className="scroll-mt-24 py-10 md:py-14">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold md:text-3xl">
                {apartments.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-200">
                {apartments.subtitle}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Stan na: {formatDate(apartments.dataLastUpdate)}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs">
              <div
                className={`rounded-full border ${COLOR_CARD_BORDER} ${COLOR_CARD_BG} px-3 py-1 text-slate-200`}
              >
                Łącznie lokali: {apartments.items.length}
              </div>
              <div className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-emerald-200">
                Dostępne:{' '}
                {
                  apartments.items.filter(
                    (apt) => apt.status === 'available'
                  ).length
                }
              </div>
            </div>
          </div>

          <div
            className={`overflow-hidden rounded-2xl border ${COLOR_CARD_BORDER} ${COLOR_TABLE_BG} shadow-xl shadow-black/40`}
          >
            <div className="max-h-[460px] overflow-auto">
              <table className="min-w-full text-left text-xs sm:text-sm">
                <thead
                  className={`sticky top-0 z-10 ${COLOR_TABLE_HEADER_BG} backdrop-blur`}
                >
                  <tr className="border-b border-slate-700/60 text-[11px] uppercase tracking-[0.16em] text-slate-400">
                    <th className="px-3 py-3 sm:px-4">Lokal</th>
                    <th className="px-3 py-3 sm:px-4">Budynek</th>
                    <th className="px-3 py-3 sm:px-4">Piętro</th>
                    <th className="px-3 py-3 sm:px-4">Pokoje</th>
                    <th className="px-3 py-3 sm:px-4">Powierzchnia</th>
                    <th className="px-3 py-3 sm:px-4">Dodatki</th>
                    <th className="px-3 py-3 sm:px-4">Cena brutto</th>
                    <th className="px-3 py-3 sm:px-4">Cena / m²</th>
                    <th className="px-3 py-3 sm:px-4">
                      Ostatnia zmiana ceny{' '}
                      <br className="hidden sm:block" />
                      <span className="text-[10px] normal-case text-slate-500">
                        w okresie ostatnich 30 miesięcy
                      </span>
                    </th>
                    <th className="px-3 py-3 sm:px-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {apartments.items.map((apt, idx) => {
                    const statusInfo = getStatusLabel(apt.status);
                    const pricePerM2 = apt.price / apt.area;

                    const hasExtras = apt.hasBalcony || apt.hasGarden;
                    const extras: string[] = [];
                    if (apt.hasBalcony) extras.push('balkon');
                    if (apt.hasGarden) extras.push('ogród');

                    return (
                      <tr
                        key={apt.id}
                        className={`border-b border-slate-700/60 transition hover:bg-slate-700/60 ${
                          idx % 2 === 0
                            ? COLOR_TABLE_ROW_EVEN
                            : COLOR_TABLE_ROW_ODD
                        }`}
                      >
                        <td className="px-3 py-3 font-medium text-slate-50 sm:px-4">
                          {apt.id}
                        </td>
                        <td className="px-3 py-3 text-slate-200 sm:px-4">
                          {apt.building}
                        </td>
                        <td className="px-3 py-3 text-slate-200 sm:px-4">
                          {apt.floor}
                        </td>
                        <td className="px-3 py-3 text-slate-200 sm:px-4">
                          {apt.rooms}
                        </td>
                        <td className="px-3 py-3 text-slate-200 sm:px-4">
                          {apt.area.toFixed(1)} m²
                        </td>
                        <td className="px-3 py-3 text-slate-200 sm:px-4">
                          {hasExtras ? extras.join(', ') : '—'}
                        </td>
                        <td className="px-3 py-3 text-slate-50 sm:px-4">
                          {formatCurrency(apt.price)}
                        </td>
                        <td className="px-3 py-3 text-slate-200 sm:px-4">
                          {formatCurrency(pricePerM2)}
                        </td>
                        <td className="px-3 py-3 text-slate-200 sm:px-4">
                          {apt.lastPriceChange ? (
                            <div className="space-y-0.5">
                              <div className="text-xs">
                                {formatDate(apt.lastPriceChange.date)}
                              </div>
                              <div className="text-[11px] text-slate-400">
                                Poprzednia cena:{' '}
                                {formatCurrency(
                                  apt.lastPriceChange.previousPrice
                                )}
                              </div>
                              <div className="text-[11px] text-emerald-300">
                                Różnica:{' '}
                                {formatCurrency(
                                  apt.price -
                                    apt.lastPriceChange.previousPrice
                                )}
                              </div>
                            </div>
                          ) : (
                            <span className="text-xs text-slate-400">
                              Brak zmian w ostatnich 30 miesiącach
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3 sm:px-4">
                          <span
                            className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${statusInfo.className}`}
                          >
                            {statusInfo.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-700/60 bg-slate-900/80 px-4 py-3 text-[11px] text-slate-400 sm:px-5">
              {apartments.legalNote}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-24 py-10 md:py-14">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div>
              <h2 className="text-2xl font-semibold md:text-3xl">
                {contact.sectionTitle}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-200">
                {contact.sectionSubtitle}
              </p>

              <form
                onSubmit={handleFormSubmit}
                className={`mt-5 space-y-4 rounded-2xl border ${COLOR_CARD_BORDER} ${COLOR_CARD_BG} p-4 sm:p-5`}
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-200">
                      Imię i nazwisko
                    </label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-slate-700/70 bg-slate-900/60 px-3 py-2 text-sm text-slate-50 outline-none ring-emerald-400/40 placeholder:text-slate-500 focus:border-emerald-400/60 focus:ring-2"
                      placeholder="Jan Kowalski"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-200">
                      E-mail lub numer telefonu
                    </label>
                    <input
                      type="text"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-slate-700/70 bg-slate-900/60 px-3 py-2 text-sm text-slate-50 outline-none ring-emerald-400/40 placeholder:text-slate-500 focus:border-emerald-400/60 focus:ring-2"
                      placeholder="jan.kowalski@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-200">
                    Wiadomość
                  </label>
                  <textarea
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    rows={4}
                    className="w-full rounded-xl border border-slate-700/70 bg-slate-900/60 px-3 py-2 text-sm text-slate-50 outline-none ring-emerald-400/40 placeholder:text-slate-500 focus:border-emerald-400/60 focus:ring-2"
                    placeholder="Napisz, które mieszkanie Cię interesuje lub kiedy chcesz się spotkać..."
                  />
                </div>

                {formError && (
                  <p className="text-xs text-rose-400">{formError}</p>
                )}
                {formSubmitted && !formError && (
                  <p className="text-xs text-emerald-300">
                    Dziękujemy za wiadomość! Skontaktujemy się z Tobą tak szybko,
                    jak to możliwe.
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button type="submit" className={primaryButtonClass}>
                    Wyślij wiadomość
                  </button>
                  <p className="text-[11px] text-slate-500">
                    Wysyłając formularz wyrażasz zgodę na kontakt w sprawie
                    oferty mieszkaniowej.
                  </p>
                </div>
              </form>
            </div>

            <div className="space-y-4">
              <div
                className={`rounded-2xl border ${COLOR_CARD_BORDER} ${COLOR_CARD_BG} p-4 text-sm text-slate-200`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Biuro sprzedaży
                </p>
                <p className="mt-1 font-semibold text-slate-50">
                  {contact.salesOfficeName}
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  {contact.address}
                </p>

                <div className="mt-3 space-y-1 text-sm">
                  <p>
                    Telefon:{' '}
                    <a
                      href={`tel:${contact.phone.replace(/\s/g, '')}`}
                      className="font-medium text-emerald-300 hover:underline"
                    >
                      {contact.phone}
                    </a>
                  </p>
                  <p>
                    E-mail:{' '}
                    <a
                      href={`mailto:${contact.email}`}
                      className="font-medium text-emerald-300 hover:underline"
                    >
                      {contact.email}
                    </a>
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    Godziny otwarcia: {contact.openingHours}
                  </p>
                  {contact.mapLink && (
                    <p className="mt-1 text-xs">
                      <a
                        href={contact.mapLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-emerald-300 underline-offset-2 hover:underline"
                      >
                        Zobacz lokalizację na mapie
                      </a>
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-100">
                <p className="font-semibold text-emerald-200">
                  Chcesz porozmawiać od razu?
                </p>
                <p className="mt-1">
                  Zadzwoń bezpośrednio do biura sprzedaży – doradca pomoże dobrać
                  mieszkanie do Twoich potrzeb i przedstawi warunki zakupu.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer
        className={`border-t ${COLOR_FOOTER_BORDER} ${COLOR_FOOTER_BG} py-6 text-xs text-slate-400`}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium text-slate-200">
              {developer.legalName}
            </p>
            <p className="text-[11px] text-slate-500">
              {developer.address} · NIP: {developer.nip}
              {developer.krs && ` · KRS: ${developer.krs}`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={developer.privacyPolicyUrl}
              className="text-[11px] text-slate-400 underline-offset-2 hover:text-emerald-300 hover:underline"
            >
              Polityka prywatności
            </a>
            <p className="text-[11px] text-slate-500">
              © {new Date().getFullYear()} {developer.name}. Wszelkie prawa
              zastrzeżone.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DeveloperOfferPage;
