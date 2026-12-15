import React, { useState, useMemo } from 'react';
import {
  Calculator,
  CheckCircle2,
  Minus,
  Plus,
  Send,
  Sparkles,
  Users,
  Wine,
} from 'lucide-react';
import { PRIVATE_DINING_SPACES, PRIVATE_MENU_TIERS } from '../data/reelsData';

export const PrivateDiningSection: React.FC = () => {
  const [guests, setGuests] = useState<number>(18);
  const [spaceId, setSpaceId] = useState<string>('oak-cellar');
  const [tierId, setTierId] = useState<string>('three-course-feast');
  const [preferredDate, setPreferredDate] = useState<string>('');
  const [contactName, setContactName] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const selectedTier = useMemo(
    () =>
      PRIVATE_MENU_TIERS.find((t) => t.id === tierId) ?? PRIVATE_MENU_TIERS[1],
    [tierId]
  );

  const selectedSpace = useMemo(
    () =>
      PRIVATE_DINING_SPACES.find((s) => s.id === spaceId) ??
      PRIVATE_DINING_SPACES[0],
    [spaceId]
  );

  const handleGuestChange = (nextGuests: number) => {
    const clamped = Math.min(40, Math.max(12, nextGuests));
    setGuests(clamped);
    // Smartly auto-suggest compatible room if guest count exceeds current room capacity
    if (clamped > 28) {
      setSpaceId('full-buyout');
    } else if (clamped > 20 && spaceId === 'oak-cellar') {
      setSpaceId('mezzanine-hearth');
    } else if (clamped < 16 && spaceId === 'mezzanine-hearth') {
      setSpaceId('oak-cellar');
    } else if (clamped < 28 && spaceId === 'full-buyout') {
      setSpaceId('mezzanine-hearth');
    }
  };

  const estimatedTotal = guests * selectedTier.pricePerPerson;
  const welcomeCocktailsValue = guests * 12;

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim()) return;
    setSubmittedCode(`PD-${Math.floor(100 + Math.random() * 900)}`);
  };

  return (
    <section
      id="private-dining"
      className="scroll-mt-16 relative border-b border-stone-800/80 bg-[#151210] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D97706]">
            <Wine className="h-3.5 w-3.5" />
            <span>Private Dining &amp; Exclusive Hire</span>
          </div>
          <h2 className="font-editorial text-4xl font-semibold text-[#F5F5F4] sm:text-5xl">
            Host 12 to 40 Guests in the Oak Cellar
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-400 sm:text-base">
            From milestone birthdays to Liverpool creative team dinners—build your bespoke menu
            estimate instantly below with zero room hire fee on food &amp; drink packages.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Visual & Room Showcase Card */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-stone-800 bg-[#1C1917] lg:col-span-5">
            <div className="relative h-72 overflow-hidden sm:h-80">
              <img
                src="images/private-dining.jpg"
                alt="The Oak Cellar private dining table at Ember & Oak Liverpool"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-[#1C1917]/25 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                <span className="rounded-full border border-[#D97706]/40 bg-[#12100E]/85 px-3 py-1 text-xs font-semibold text-[#F59E0B] backdrop-blur-md">
                  {selectedSpace.name} &bull; {selectedSpace.capacity}
                </span>
                <span className="rounded-full bg-[#12100E]/85 px-3 py-1 text-[11px] font-medium text-stone-300 backdrop-blur-md">
                  No Room Hire Fee
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-[#F5F5F4]">
                  {selectedSpace.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                  {selectedSpace.description}
                </p>

                {/* Live Cost Estimator Breakdown */}
                <div className="mt-6 rounded-2xl border border-stone-800 bg-[#12100E]/80 p-5">
                  <div className="flex items-center justify-between text-xs uppercase tracking-wider text-stone-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calculator className="h-3.5 w-3.5 text-[#D97706]" />
                      Instant Event Estimate
                    </span>
                    <span>{guests} Guests</span>
                  </div>

                  <div className="mt-3 flex items-baseline justify-between border-b border-stone-800 pb-3">
                    <div>
                      <p className="text-sm font-semibold text-[#F5F5F4]">
                        {selectedTier.name}
                      </p>
                      <p className="text-xs text-stone-400">
                        &pound;{selectedTier.pricePerPerson} per person &times; {guests}
                      </p>
                    </div>
                    <p className="font-editorial text-4xl font-semibold tabular-nums text-[#D97706]">
                      &pound;{estimatedTotal.toLocaleString()}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs text-stone-400">
                    <span>Printed bespoke menus &amp; candlelight</span>
                    <span className="font-semibold text-emerald-400">Included</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-xs text-stone-400">
                    <span>Optional arrival Negroni/Spritz reception</span>
                    <span>~&pound;{welcomeCocktailsValue.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Private Hire Calculator & Enquiry Form */}
          <div className="rounded-3xl border border-stone-800 bg-[#1C1917] p-6 sm:p-8 lg:col-span-7">
            {submittedCode ? (
              <div className="flex h-full flex-col justify-center py-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-950/60 text-emerald-400">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
                  Enquiry Received &bull; Ref {submittedCode}
                </p>
                <h3 className="mt-1 font-editorial text-3xl font-semibold text-[#F5F5F4] sm:text-4xl">
                  Thank you, {contactName}
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-stone-300">
                  Our Liverpool Events Manager will reply to{' '}
                  <strong className="text-[#F5F5F4]">{contactEmail}</strong> within 4 business
                  hours with provisional availability for{' '}
                  <strong className="text-[#F59E0B]">{guests} guests</strong> in{' '}
                  <strong className="text-[#F5F5F4]">{selectedSpace.name}</strong> (estimated{' '}
                  &pound;{estimatedTotal.toLocaleString()}).
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedCode(null)}
                  className="mt-7 self-start rounded-full border border-stone-700 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-200 transition-colors hover:border-[#D97706] hover:text-[#D97706]"
                >
                  Adjust Estimate or Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-6">
                {/* 1. Guest Slider 12 - 40 */}
                <div>
                  <div className="mb-2.5 flex items-center justify-between">
                    <label
                      htmlFor="private-guests-range"
                      className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-stone-300"
                    >
                      <Users className="h-3.5 w-3.5 text-[#D97706]" />
                      <span>Group Size (12–40 Guests)</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease guests"
                        onClick={() => handleGuestChange(guests - 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-700 bg-[#12100E] text-stone-300 hover:border-[#D97706]"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-[4.5rem] text-center text-sm font-bold tabular-nums text-[#F59E0B]">
                        {guests} guests
                      </span>
                      <button
                        type="button"
                        aria-label="Increase guests"
                        onClick={() => handleGuestChange(guests + 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-700 bg-[#12100E] text-stone-300 hover:border-[#D97706]"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  <input
                    id="private-guests-range"
                    type="range"
                    min={12}
                    max={40}
                    value={guests}
                    onChange={(e) => handleGuestChange(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#12100E] accent-[#D97706]"
                  />
                  <div className="mt-1.5 flex justify-between text-[11px] text-stone-500">
                    <span>12 (Intimate Table)</span>
                    <span>24 (Mezzanine)</span>
                    <span>40 (Full Venue)</span>
                  </div>
                </div>

                {/* 2. Space Selection */}
                <div>
                  <span className="mb-2.5 block text-xs font-semibold uppercase tracking-[0.16em] text-stone-300">
                    Select Space
                  </span>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {PRIVATE_DINING_SPACES.map((space) => {
                      const active = space.id === spaceId;
                      const fits =
                        guests >= space.minGuests && guests <= space.maxGuests;
                      return (
                        <button
                          key={space.id}
                          type="button"
                          onClick={() => {
                            setSpaceId(space.id);
                            if (guests < space.minGuests) setGuests(space.minGuests);
                            if (guests > space.maxGuests) setGuests(space.maxGuests);
                          }}
                          className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                            active
                              ? 'border-[#D97706] bg-[#D97706]/15'
                              : 'border-stone-800 bg-[#12100E]/75 hover:border-stone-700'
                          }`}
                        >
                          <span className="text-xs font-semibold text-[#F5F5F4]">
                            {space.name}
                          </span>
                          <span className="mt-1 text-[11px] text-stone-400">
                            {space.capacity}
                          </span>
                          {fits && (
                            <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#D97706]">
                              <Sparkles className="h-2.5 w-2.5" />
                              Ideal Fit
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Menu Tier Selection */}
                <div>
                  <span className="mb-2.5 block text-xs font-semibold uppercase tracking-[0.16em] text-stone-300">
                    Dining &amp; Drinks Package
                  </span>
                  <div className="space-y-2">
                    {PRIVATE_MENU_TIERS.map((tier) => {
                      const active = tier.id === tierId;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setTierId(tier.id)}
                          className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-all ${
                            active
                              ? 'border-[#D97706] bg-[#D97706]/15'
                              : 'border-stone-800 bg-[#12100E]/75 hover:border-stone-700'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-semibold text-[#F5F5F4]">
                              {tier.name}
                            </p>
                            <p className="mt-0.5 text-xs text-stone-400">
                              {tier.includes}
                            </p>
                          </div>
                          <span className="shrink-0 font-sans text-sm font-bold tabular-nums text-[#D97706]">
                            &pound;{tier.pricePerPerson}/pp
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Quick Enquiry Fields */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    aria-label="Your Name"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="rounded-xl border border-stone-800 bg-[#12100E] px-3.5 py-2.5 text-sm text-[#F5F5F4] placeholder-stone-500 focus:border-[#D97706] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    aria-label="Email Address"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="rounded-xl border border-stone-800 bg-[#12100E] px-3.5 py-2.5 text-sm text-[#F5F5F4] placeholder-stone-500 focus:border-[#D97706] focus:outline-none"
                  />
                  <input
                    type="date"
                    aria-label="Preferred Event Date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="rounded-xl border border-stone-800 bg-[#12100E] px-3.5 py-2.5 text-sm text-[#F5F5F4] focus:border-[#D97706] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    placeholder="Occasion or bespoke requests (e.g. vegan guests, projector, DJ)"
                    aria-label="Event notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="flex-1 rounded-xl border border-stone-800 bg-[#12100E] px-3.5 py-2.5 text-sm text-[#F5F5F4] placeholder-stone-500 focus:border-[#D97706] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#D97706] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#12100E] transition-colors hover:bg-[#F59E0B]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Request Proposal</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
