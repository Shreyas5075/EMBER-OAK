import React, { useEffect } from 'react';
import { CalendarCheck, X } from 'lucide-react';
import { ReservationWidget } from './ReservationWidget';

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-booking-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-2xl rounded-3xl border border-stone-800 bg-[#151210] p-5 shadow-2xl sm:p-7"
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-stone-800 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D97706]">
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>74 Bold Street &bull; Liverpool L1</span>
            </div>
            <h2
              id="modal-booking-title"
              className="mt-1 font-editorial text-3xl font-semibold text-[#F5F5F4]"
            >
              Reserve Your Table
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation dialog"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-800 bg-[#1C1917] text-stone-300 transition-colors hover:border-[#D97706] hover:text-[#F5F5F4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ReservationWidget variant="modal" onCloseModal={onClose} />
      </div>
    </div>
  );
};
