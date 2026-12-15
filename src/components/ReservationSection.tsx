import React from 'react';
import { CalendarCheck, Flame, GlassWater, ShieldCheck } from 'lucide-react';
import { ReservationWidget } from './ReservationWidget';

export const ReservationSection: React.FC = () => {
  return (
    <section
      id="reservations"
      className="scroll-mt-16 relative border-b border-stone-800/80 bg-[#12100E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Editorial Hospitality Column */}
          <div className="lg:col-span-5">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D97706]">
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>Instant Reservations</span>
            </div>

            <h2 className="font-editorial text-4xl font-semibold leading-tight text-[#F5F5F4] sm:text-5xl">
              Your Table Beside the Oak Hearth
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-stone-300 sm:text-base">
              Book directly in seconds with zero booking fees. Whether it&apos;s an intimate
              anniversary dinner or late-night small plates and smoked bourbon, we hold spots
              both in the main room and at our chef&apos;s grill pass.
            </p>

            <div className="mt-8 space-y-5 border-t border-stone-800/90 pt-8">
              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-stone-800 bg-[#1C1917] text-[#D97706]">
                  <Flame className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F5F4]">
                    Open Kitchen Counter Seating
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-400">
                    Ask for hearth counter seats in your note to watch dry-aged cuts hit live
                    English oak embers up close.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-stone-800 bg-[#1C1917] text-[#D97706]">
                  <GlassWater className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F5F4]">
                    Cocktails Only? Walk In Any Time
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-400">
                    14 brass bar stools are kept unbooked nightly for Bold Street walk-ins,
                    espresso martinis, and bar snacks.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-stone-800 bg-[#1C1917] text-[#D97706]">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F5F4]">
                    Frictionless Instant Confirmation
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-400">
                    Immediate confirmation code, calendar download, and direct line to our Bold
                    Street floor manager on{' '}
                    <a
                      href="tel:+441515550192"
                      className="text-[#D97706] underline underline-offset-2"
                    >
                      0151 555 0192
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Inline Reservation Widget */}
          <div className="lg:col-span-7">
            <ReservationWidget variant="inline" />
          </div>
        </div>
      </div>
    </section>
  );
};
