import React from 'react';
import {
  ArrowDownRight,
  CalendarCheck,
  Clock,
  Flame,
  Gift,
  MapPin,
  Star,
} from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';
import { MenuItem } from '../types';

interface HeroSectionProps {
  onOpenBookingModal: () => void;
  onSelectMenuItem: (item: MenuItem) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBookingModal,
  onSelectMenuItem,
}) => {
  const heroSpecial = MENU_ITEMS.find((m) => m.id === 'wm-1') ?? MENU_ITEMS[0];

  return (
    <section
      id="top"
      className="relative flex min-h-[88vh] items-center overflow-hidden border-b border-stone-800/80 bg-[#12100E]"
    >
      {/* Full-bleed culinary photography background */}
      <div className="absolute inset-0">
        <img
          src="images/hero-cocktail-oak.jpg"
          alt="Ember & Oak signature smoked amber craft cocktail on charred oak"
          className="h-full w-full object-cover object-[70%_center] opacity-85 sm:object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#12100E] via-[#12100E]/82 to-[#12100E]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12100E] via-transparent to-[#12100E]/50" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-96 w-96 rounded-full bg-[#D97706]/10 blur-[120px]"
        />
      </div>

      {/* Hero Foreground */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:flex-row lg:items-end lg:px-8">
        <div className="max-w-2xl">
          {/* Opening Hours Live Badge */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-stone-700/80 bg-[#1C1917]/90 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <Clock className="h-3.5 w-3.5 text-[#D97706]" />
            <span className="text-xs font-medium tracking-wide text-[#F5F5F4]">
              Open Today &bull; 12:00 PM – 11:30 PM
            </span>
          </div>

          {/* Editorial Serif Headline */}
          <h1 className="font-editorial text-5xl font-semibold leading-[1.03] text-[#F5F5F4] text-balance sm:text-6xl lg:text-7xl">
            Wood-Fired Dining &amp;{' '}
            <span className="italic font-normal text-[#D97706]">Craft Cocktails</span>{' '}
            on Bold Street
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
            28-day dry-aged British cuts kissed by aged English oak embers, seasonal small
            plates, and house-smoked infusions in the beating heart of Liverpool L1.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenBookingModal}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#D97706] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#12100E] shadow-[0_10px_30px_rgba(217,119,6,0.3)] transition-all hover:bg-[#F59E0B] hover:shadow-[0_14px_36px_rgba(217,119,6,0.45)] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
            >
              <CalendarCheck className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              <span>Book a Table</span>
            </button>

            <a
              href="#menus"
              className="inline-flex items-center gap-2 rounded-full border border-stone-700 bg-[#1C1917]/80 px-6 py-3.5 text-sm font-medium uppercase tracking-[0.12em] text-[#F5F5F4] backdrop-blur-sm transition-colors hover:border-[#D97706] hover:text-[#D97706]"
            >
              <span>Explore Menus</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#experiences"
              className="inline-flex items-center gap-2 rounded-full border border-stone-800 bg-[#12100E]/75 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-stone-300 backdrop-blur-sm transition-colors hover:border-[#D97706] hover:text-[#F59E0B]"
            >
              <Gift className="h-3.5 w-3.5 text-[#D97706]" />
              <span>Gift Vouchers</span>
            </a>
          </div>

          {/* Hospitality Trust & Address Strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-stone-800/90 pt-7 sm:grid-cols-3 sm:gap-6">
            <a
              href="#location"
              className="group flex items-start gap-2.5 transition-colors hover:text-[#D97706]"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#F5F5F4] group-hover:text-[#D97706]">
                  74 Bold Street
                </p>
                <p className="mt-0.5 text-xs text-stone-400">
                  Liverpool L1 4HR &bull; 2 min Central Stn
                </p>
              </div>
            </a>

            <a href="#location" className="group flex items-start gap-2.5">
              <Star className="mt-0.5 h-4 w-4 shrink-0 fill-[#D97706] text-[#D97706]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#F5F5F4] group-hover:text-[#D97706]">
                  4.8 ★ Rated Bistro
                </p>
                <p className="mt-0.5 text-xs text-stone-400">
                  Google &amp; TripAdvisor Verified
                </p>
              </div>
            </a>

            <button
              type="button"
              onClick={onOpenBookingModal}
              className="group flex items-start gap-2.5 text-left"
            >
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#D97706]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#F5F5F4] group-hover:text-[#D97706]">
                  Walk-Ins Welcome
                </p>
                <p className="mt-0.5 text-xs text-stone-400">
                  14 counter seats held nightly
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Interactive Quick-Conversion Card on Desktop */}
        <div className="hidden w-80 shrink-0 rounded-2xl border border-stone-800/90 bg-[#1C1917]/90 p-5 backdrop-blur-md lg:block">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D97706]">
            <span className="inline-flex items-center gap-1.5">
              <Flame className="h-3.5 w-3.5" />
              Tonight&apos;s Hearth
            </span>
            <span className="rounded-full bg-emerald-950/70 px-2 py-0.5 text-[10px] text-emerald-300">
              2 sittings left
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelectMenuItem(heroSpecial)}
            className="mt-3 w-full rounded-xl border border-stone-800 bg-[#12100E]/80 p-3.5 text-left transition-colors hover:border-[#D97706]"
          >
            <p className="font-editorial text-xl font-semibold text-[#F5F5F4]">
              {heroSpecial.name}
            </p>
            <div className="mt-1 flex items-center justify-between text-xs text-stone-400">
              <span>Customise &amp; Pre-Order</span>
              <span className="font-bold text-[#D97706]">
                &pound;{heroSpecial.price.toFixed(2)}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenBookingModal}
            className="mt-3 flex w-full items-center justify-between rounded-xl bg-[#D97706]/15 px-4 py-2.5 text-xs font-semibold text-[#F59E0B] transition-colors hover:bg-[#D97706] hover:text-[#12100E]"
          >
            <span>Next Prime Table: 19:15</span>
            <span>Reserve &rarr;</span>
          </button>
        </div>
      </div>
    </section>
  );
};
