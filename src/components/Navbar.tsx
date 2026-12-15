import React, { useState, useEffect } from 'react';
import { CalendarCheck, Flame, Menu, Phone, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  cartTotal: number;
  onOpenOrderDrawer: () => void;
  onOpenBookingModal: () => void;
}

const NAV_LINKS = [
  { label: 'Menus', href: '#menus' },
  { label: 'Reels', href: '#reels' },
  { label: 'Shop & Vouchers', href: '#experiences' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Private Dining', href: '#private-dining' },
  { label: 'Visit Us', href: '#location' },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  cartTotal,
  onOpenOrderDrawer,
  onOpenBookingModal,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-stone-800/90 bg-[#12100E]/95 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
          : 'border-b border-transparent bg-gradient-to-b from-[#12100E]/90 to-[#12100E]/40 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <a href="#top" className="group flex items-center gap-3 focus:outline-none">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D97706]/40 bg-[#1C1917] text-[#D97706] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#D97706]">
            <Flame className="h-4 w-4" />
          </span>
          <div className="flex flex-col">
            <span className="font-editorial text-xl font-semibold tracking-[0.16em] text-[#F5F5F4] sm:text-2xl">
              EMBER &amp; OAK
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-stone-400">
              Bold Street &bull; Liverpool
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-5 xl:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.15em] text-stone-300 transition-colors hover:text-[#D97706]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href="tel:+441515550192"
            className="hidden items-center gap-1.5 text-xs font-medium text-stone-400 transition-colors hover:text-[#F5F5F4] md:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#D97706]" />
            <span>0151 555 0192</span>
          </a>

          <button
            type="button"
            onClick={onOpenOrderDrawer}
            aria-label="Open order bag"
            className="inline-flex items-center gap-2 rounded-full border border-stone-700 bg-[#1C1917] px-3 py-2 text-xs font-semibold text-[#F5F5F4] transition-colors hover:border-[#D97706] hover:text-[#F59E0B] sm:px-4"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#D97706]" />
            <span className="tabular-nums">
              {cartCount > 0 ? `${cartCount} • £${cartTotal.toFixed(0)}` : 'Order'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenBookingModal}
            className="inline-flex items-center gap-2 rounded-full bg-[#D97706] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#12100E] shadow-sm transition-all hover:bg-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#D97706]/60 sm:px-5 sm:py-2.5"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            <span>Book a Table</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-800 bg-[#1C1917] text-[#F5F5F4] xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-stone-800 bg-[#12100E] px-4 py-4 xl:hidden">
          <nav className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium tracking-wide text-stone-200 transition-colors hover:bg-[#1C1917] hover:text-[#D97706]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="tel:+441515550192"
            className="mt-3 flex items-center gap-2 rounded-lg border border-stone-800 bg-[#1C1917] px-3 py-2.5 text-sm text-stone-300"
          >
            <Phone className="h-4 w-4 text-[#D97706]" />
            <span>Call Venue: 0151 555 0192</span>
          </a>
        </div>
      )}
    </header>
  );
};
