import React from 'react';
import { Sparkles, X } from 'lucide-react';

interface TopDemoBarProps {
  visible: boolean;
  onDismiss: () => void;
}

export const TopDemoBar: React.FC<TopDemoBarProps> = ({ visible, onDismiss }) => {
  if (!visible) return null;

  return (
    <div
      role="banner"
      aria-label="Concept attribution"
      className="relative z-50 border-b border-stone-800/90 bg-[#1A1613] text-[#F5F5F4]"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex flex-1 items-center justify-center gap-2.5 text-center sm:text-[13px]">
          <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-[#D97706] shadow-[0_0_8px_rgba(217,119,6,0.8)]" />
          <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-[#D97706] sm:inline" />
          <p className="tracking-wide text-stone-300">
            <span className="font-medium text-[#F5F5F4]">Live Hospitality Concept</span>
            <span className="mx-1.5 text-stone-500">—</span>
            <span>Web Design + On-Site Food &amp; Reel Shoot by </span>
            <span className="font-semibold text-[#D97706]">Shreyas Ghag</span>
          </p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss concept bar"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-stone-400 transition-colors hover:bg-stone-800 hover:text-[#F5F5F4]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
