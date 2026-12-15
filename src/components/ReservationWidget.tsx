import React, { useState, useMemo } from 'react';
import {
  Calendar,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Flame,
  PartyPopper,
  Sparkles,
  Users,
} from 'lucide-react';
import { OccasionType, ReservationData } from '../types';

interface ReservationWidgetProps {
  variant?: 'inline' | 'modal';
  onCloseModal?: () => void;
  onJumpToPrivateDining?: () => void;
}

const TIME_SLOTS = [
  { time: '18:00', note: 'Early Hearth' },
  { time: '18:30', note: 'Available' },
  { time: '19:15', note: '2 tables left', highlight: true },
  { time: '20:00', note: 'Prime Sitting' },
  { time: '20:45', note: 'Late Service' },
];

const OCCASIONS: { label: OccasionType; perk: string }[] = [
  { label: 'Casual', perk: 'Relaxed table near the open kitchen or lounge' },
  { label: 'Birthday', perk: 'Includes complimentary sparkler & dessert note' },
  { label: 'Date Night', perk: 'Priority candlelit corner booth seating' },
];

const PARTY_SIZES = [1, 2, 3, 4, 5, 6, 7, 8];

function formatISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getNextWeekdayDate(targetDay: number): Date {
  const now = new Date();
  const diff = (targetDay - now.getDay() + 7) % 7 || 7;
  const result = new Date(now);
  result.setDate(now.getDate() + diff);
  return result;
}

function formatReadableDate(iso: string): string {
  if (!iso) return 'Selected date';
  const [y, m, d] = iso.split('-').map(Number);
  const parsed = new Date(y, m - 1, d);
  return parsed.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export const ReservationWidget: React.FC<ReservationWidgetProps> = ({
  variant = 'inline',
  onCloseModal,
  onJumpToPrivateDining,
}) => {
  const todayStr = useMemo(() => formatISODate(new Date()), []);
  const quickDates = useMemo(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const friday = getNextWeekdayDate(5);
    const saturday = getNextWeekdayDate(6);

    return [
      { label: 'Today', value: formatISODate(today) },
      { label: 'Tomorrow', value: formatISODate(tomorrow) },
      { label: 'This Fri', value: formatISODate(friday) },
      { label: 'This Sat', value: formatISODate(saturday) },
    ];
  }, []);

  const [form, setForm] = useState<ReservationData>({
    partySize: 2,
    date: todayStr,
    timeSlot: '19:15',
    occasion: 'Date Night',
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    dietaryNotes: '',
  });

  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedOccasionPerk =
    OCCASIONS.find((o) => o.label === form.occasion)?.perk ?? '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.guestName.trim() || !form.guestEmail.trim()) {
      setErrorMsg('Please enter your name and email address for instant confirmation.');
      return;
    }
    setErrorMsg(null);
    const code = `EO-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(code);
  };

  const handleDownloadCalendar = () => {
    const [y, m, d] = form.date.split('-');
    const [hh, mm] = form.timeSlot.split(':');
    const startStamp = `${y}${m}${d}T${hh}${mm}00`;
    const endHour = String((Number(hh) + 2) % 24).padStart(2, '0');
    const endStamp = `${y}${m}${d}T${endHour}${mm}00`;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Ember & Oak Liverpool//Table Reservation//EN',
      'BEGIN:VEVENT',
      `UID:${confirmedRef || 'EO-BOOKING'}@emberandoak.co.uk`,
      `DTSTART:${startStamp}`,
      `DTEND:${endStamp}`,
      `SUMMARY:Table at Ember & Oak (${form.partySize === 8 ? '8+' : form.partySize} guests)`,
      'LOCATION:74 Bold Street, Liverpool L1 4HR',
      `DESCRIPTION:Reservation Ref ${confirmedRef}. Occasion: ${form.occasion}.`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `Ember-and-Oak-${form.date}.ics`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  if (confirmedRef) {
    return (
      <div className="rounded-2xl border border-[#D97706]/50 bg-[#1C1917] p-6 sm:p-8">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-950/60 text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
                Table Confirmed
              </p>
              <h3 className="font-editorial text-3xl font-semibold text-[#F5F5F4]">
                We&apos;ll see you on Bold Street, {form.guestName.split(' ')[0]}
              </h3>
            </div>
          </div>
          <span className="rounded-full border border-stone-700 bg-[#12100E] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#F59E0B]">
            Ref: {confirmedRef}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-stone-800 bg-[#12100E]/80 p-4 sm:grid-cols-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-stone-400">Party</p>
            <p className="mt-1 text-sm font-semibold text-[#F5F5F4]">
              {form.partySize === 8 ? '8+ Guests' : `${form.partySize} Guests`}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-stone-400">Date</p>
            <p className="mt-1 text-sm font-semibold text-[#F5F5F4]">
              {formatReadableDate(form.date)}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-stone-400">Sitting</p>
            <p className="mt-1 text-sm font-semibold text-[#D97706]">{form.timeSlot}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-stone-400">Occasion</p>
            <p className="mt-1 text-sm font-semibold text-[#F5F5F4]">{form.occasion}</p>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-stone-400">
          Confirmation sent to <strong className="text-stone-200">{form.guestEmail}</strong>.{' '}
          {selectedOccasionPerk}. Tables are held for 15 minutes at{' '}
          <strong className="text-stone-200">74 Bold Street, Liverpool L1 4HR</strong>.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadCalendar}
            className="inline-flex items-center gap-2 rounded-full bg-[#D97706] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#12100E] transition-colors hover:bg-[#F59E0B]"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            <span>Add to Calendar</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmedRef(null)}
            className="rounded-full border border-stone-700 px-5 py-2.5 text-xs font-medium text-stone-300 transition-colors hover:border-[#D97706] hover:text-[#F5F5F4]"
          >
            Modify or Book Another
          </button>

          {variant === 'modal' && onCloseModal && (
            <button
              type="button"
              onClick={onCloseModal}
              className="ml-auto text-xs font-medium text-stone-400 underline-offset-4 hover:text-[#F5F5F4] hover:underline"
            >
              Return to site
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-stone-800/90 bg-[#1C1917] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-7"
    >
      {/* 1. Party Size Selector */}
      <div>
        <div className="mb-2.5 flex items-center justify-between">
          <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-stone-300">
            <Users className="h-3.5 w-3.5 text-[#D97706]" />
            <span>Party Size</span>
          </label>
          <span className="text-xs text-stone-400">
            {form.partySize === 8 ? '8+ Guests (Large table)' : `${form.partySize} Guests`}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {PARTY_SIZES.map((size) => {
            const active = form.partySize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, partySize: size }))}
                className={`rounded-xl border py-2.5 text-sm font-semibold transition-all ${
                  active
                    ? 'border-[#D97706] bg-[#D97706] text-[#12100E] shadow-sm'
                    : 'border-stone-800 bg-[#12100E]/80 text-stone-300 hover:border-stone-600'
                }`}
              >
                {size === 8 ? '8+' : size}
              </button>
            );
          })}
        </div>

        {form.partySize === 8 && (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D97706]/30 bg-[#D97706]/10 px-3.5 py-2 text-xs text-amber-200">
            <span>Planning a celebration for 12–40 guests?</span>
            <a
              href="#private-dining"
              onClick={() => {
                if (onJumpToPrivateDining) onJumpToPrivateDining();
                if (onCloseModal) onCloseModal();
              }}
              className="font-semibold text-[#F59E0B] underline underline-offset-2 hover:text-white"
            >
              Explore Private Dining &rarr;
            </a>
          </div>
        )}
      </div>

      {/* 2. Date Picker */}
      <div>
        <div className="mb-2.5 flex items-center justify-between">
          <label
            htmlFor={`booking-date-${variant}`}
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-stone-300"
          >
            <Calendar className="h-3.5 w-3.5 text-[#D97706]" />
            <span>Select Date</span>
          </label>
          <span className="text-xs text-[#D97706]">{formatReadableDate(form.date)}</span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {quickDates.map((d) => {
            const active = form.date === d.value;
            return (
              <button
                key={d.label}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, date: d.value }))}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'border-[#D97706] bg-[#D97706]/20 text-[#F59E0B]'
                    : 'border-stone-800 bg-[#12100E]/80 text-stone-300 hover:border-stone-600'
                }`}
              >
                {d.label}
              </button>
            );
          })}

          <input
            id={`booking-date-${variant}`}
            type="date"
            min={todayStr}
            value={form.date}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, date: e.target.value || todayStr }))
            }
            className="col-span-2 rounded-xl border border-stone-800 bg-[#12100E] px-3 py-2 text-xs font-medium text-[#F5F5F4] focus:border-[#D97706] focus:outline-none sm:col-span-1"
          />
        </div>
      </div>

      {/* 3. Time Slot Pills */}
      <div>
        <div className="mb-2.5 flex items-center justify-between">
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-stone-300">
            <Clock className="h-3.5 w-3.5 text-[#D97706]" />
            <span>Available Sittings</span>
          </span>
          <span className="text-[11px] text-stone-400">2hr table duration</span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {TIME_SLOTS.map((slot) => {
            const active = form.timeSlot === slot.time;
            return (
              <button
                key={slot.time}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, timeSlot: slot.time }))}
                className={`flex flex-col items-center rounded-xl border px-3 py-2.5 transition-all ${
                  active
                    ? 'border-[#D97706] bg-[#D97706] text-[#12100E] shadow-[0_0_20px_rgba(217,119,6,0.25)]'
                    : 'border-stone-800 bg-[#12100E]/80 text-[#F5F5F4] hover:border-stone-600'
                }`}
              >
                <span className="text-sm font-bold tabular-nums">{slot.time}</span>
                <span
                  className={`mt-0.5 text-[10px] font-medium ${
                    active
                      ? 'text-[#12100E]/85'
                      : slot.highlight
                        ? 'text-[#D97706]'
                        : 'text-stone-400'
                  }`}
                >
                  {slot.note}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Occasion Tag */}
      <div>
        <div className="mb-2.5 flex items-center justify-between">
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-stone-300">
            <PartyPopper className="h-3.5 w-3.5 text-[#D97706]" />
            <span>Occasion</span>
          </span>
          <span className="hidden text-[11px] text-stone-400 sm:inline">
            {selectedOccasionPerk}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {OCCASIONS.map(({ label }) => {
            const active = form.occasion === label;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, occasion: label }))}
                className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                  active
                    ? 'border-[#D97706] bg-[#D97706]/20 text-[#F59E0B]'
                    : 'border-stone-800 bg-[#12100E]/80 text-stone-300 hover:border-stone-600'
                }`}
              >
                {label === 'Date Night' && <Sparkles className="h-3 w-3" />}
                {label === 'Birthday' && <PartyPopper className="h-3 w-3" />}
                {label === 'Casual' && <Flame className="h-3 w-3" />}
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Guest Details */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`guest-name-${variant}`}
            className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-stone-400"
          >
            Full Name *
          </label>
          <input
            id={`guest-name-${variant}`}
            type="text"
            required
            placeholder="e.g. Hannah Davies"
            value={form.guestName}
            onChange={(e) => setForm((prev) => ({ ...prev, guestName: e.target.value }))}
            className="w-full rounded-xl border border-stone-800 bg-[#12100E] px-3.5 py-2.5 text-sm text-[#F5F5F4] placeholder-stone-500 focus:border-[#D97706] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`guest-email-${variant}`}
            className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-stone-400"
          >
            Email Address *
          </label>
          <input
            id={`guest-email-${variant}`}
            type="email"
            required
            placeholder="hannah@example.co.uk"
            value={form.guestEmail}
            onChange={(e) => setForm((prev) => ({ ...prev, guestEmail: e.target.value }))}
            className="w-full rounded-xl border border-stone-800 bg-[#12100E] px-3.5 py-2.5 text-sm text-[#F5F5F4] placeholder-stone-500 focus:border-[#D97706] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`guest-phone-${variant}`}
            className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-stone-400"
          >
            Mobile (Optional SMS Reminder)
          </label>
          <input
            id={`guest-phone-${variant}`}
            type="tel"
            placeholder="07700 900123"
            value={form.guestPhone}
            onChange={(e) => setForm((prev) => ({ ...prev, guestPhone: e.target.value }))}
            className="w-full rounded-xl border border-stone-800 bg-[#12100E] px-3.5 py-2.5 text-sm text-[#F5F5F4] placeholder-stone-500 focus:border-[#D97706] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`guest-notes-${variant}`}
            className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-stone-400"
          >
            Dietary / Seating Note
          </label>
          <input
            id={`guest-notes-${variant}`}
            type="text"
            placeholder="Allergies, hearth counter, booth..."
            value={form.dietaryNotes}
            onChange={(e) => setForm((prev) => ({ ...prev, dietaryNotes: e.target.value }))}
            className="w-full rounded-xl border border-stone-800 bg-[#12100E] px-3.5 py-2.5 text-sm text-[#F5F5F4] placeholder-stone-500 focus:border-[#D97706] focus:outline-none"
          />
        </div>
      </div>

      {errorMsg && (
        <p role="alert" className="text-xs font-medium text-amber-400">
          {errorMsg}
        </p>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] text-stone-400">
          No card deposit required for parties under 8 guests. Free cancellation up to 4 hours
          prior.
        </p>
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#D97706] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#12100E] shadow-[0_10px_28px_rgba(217,119,6,0.28)] transition-all hover:bg-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
        >
          <span>Confirm Table &bull; {form.timeSlot}</span>
        </button>
      </div>
    </form>
  );
};
