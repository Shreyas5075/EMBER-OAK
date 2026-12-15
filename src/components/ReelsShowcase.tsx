import React, { useState, useEffect } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Eye,
  Film,
  Heart,
  Pause,
  Play,
  Utensils,
  X,
} from 'lucide-react';
import { REELS_DATA } from '../data/reelsData';
import { MenuCourse, ReelItem } from '../types';

interface ReelsShowcaseProps {
  onSelectCourseFromReel: (course: MenuCourse) => void;
  onOrderFromReel: (menuItemId: string) => void;
}

export const ReelsShowcase: React.FC<ReelsShowcaseProps> = ({
  onSelectCourseFromReel,
  onOrderFromReel,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [activeReelIndex, setActiveReelIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const activeReel: ReelItem | null =
    activeReelIndex !== null ? REELS_DATA[activeReelIndex] : null;

  useEffect(() => {
    if (activeReelIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveReelIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveReelIndex((prev) =>
          prev === null ? null : (prev + 1) % REELS_DATA.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveReelIndex((prev) =>
          prev === null ? null : (prev - 1 + REELS_DATA.length) % REELS_DATA.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeReelIndex]);

  const toggleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOpenReel = (index: number) => {
    setActiveReelIndex(index);
    setIsPlaying(true);
  };

  return (
    <section
      id="reels"
      className="scroll-mt-16 relative border-b border-stone-800/80 bg-[#151210] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D97706]">
              <Film className="h-3.5 w-3.5" />
              <span>Atmosphere &amp; Reels</span>
            </div>
            <h2 className="font-editorial text-4xl font-semibold text-[#F5F5F4] sm:text-5xl">
              Fire, Smoke &amp; Bold Street Nights
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-400 sm:text-base">
              Hover any 9:16 vertical reel for a live motion preview or tap to open our on-site
              hospitality shoot gallery—captured during Friday dinner service.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-stone-800 bg-[#1C1917] px-4 py-2 text-xs text-stone-300 lg:self-auto">
            <Camera className="h-3.5 w-3.5 text-[#D97706]" />
            <span>
              On-Site Production by <strong className="text-[#F5F5F4]">Shreyas Ghag</strong>
            </span>
          </div>
        </div>

        {/* 4-Card 9:16 Vertical Reel Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REELS_DATA.map((reel, index) => {
            const isHovered = hoveredId === reel.id;
            const isLiked = !!likedIds[reel.id];

            return (
              <div
                key={reel.id}
                role="button"
                tabIndex={0}
                onClick={() => handleOpenReel(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenReel(index);
                  }
                }}
                onMouseEnter={() => setHoveredId(reel.id)}
                onMouseLeave={() => setHoveredId(null)}
                aria-label={`Play reel: ${reel.title}`}
                className="group relative aspect-[9/16] cursor-pointer overflow-hidden rounded-2xl border border-stone-800 bg-[#1C1917] shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D97706]/70 focus:outline-none focus:ring-2 focus:ring-[#D97706]"
              >
                {/* Vertical Photo with Motion Preview on Hover */}
                <img
                  src={reel.image}
                  alt={reel.title}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-[2200ms] ease-out ${
                    isHovered ? 'scale-110 brightness-105' : 'scale-100 brightness-95'
                  }`}
                />

                {/* Top Reel Progress Bar */}
                <div className="absolute inset-x-3 top-3 z-20 flex flex-col gap-2.5">
                  <div className="h-0.5 w-full overflow-hidden rounded-full bg-white/20">
                    <div
                      className={`h-full rounded-full bg-[#D97706] transition-all ${
                        isHovered ? 'animate-progress-reel' : 'w-1/4 opacity-60'
                      }`}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#12100E]/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#F5F5F4] backdrop-blur-md">
                      {isHovered ? (
                        <>
                          <span className="flex items-end gap-0.5 h-2.5">
                            <span className="w-0.5 h-2.5 bg-[#D97706] animate-pulse rounded-full" />
                            <span className="w-0.5 h-1.5 bg-[#D97706] animate-bounce rounded-full" />
                            <span className="w-0.5 h-2 bg-[#D97706] animate-pulse rounded-full" />
                          </span>
                          <span>Previewing</span>
                        </>
                      ) : (
                        <>
                          <Film className="h-3 w-3 text-[#D97706]" />
                          <span>Reel</span>
                        </>
                      )}
                    </span>

                    <span className="rounded-full bg-[#12100E]/75 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-stone-200 backdrop-blur-md">
                      {reel.duration}
                    </span>
                  </div>
                </div>

                {/* Center Play Badge */}
                <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#12100E]/60 text-[#F5F5F4] backdrop-blur-md transition-all duration-300 ${
                      isHovered
                        ? 'scale-110 border-[#D97706] bg-[#D97706] text-[#12100E] shadow-[0_0_30px_rgba(217,119,6,0.6)]'
                        : 'scale-95 opacity-85'
                    }`}
                  >
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </div>
                </div>

                {/* Bottom Scrim & Metadata */}
                <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#12100E] via-[#12100E]/85 to-transparent p-4 pt-16">
                  <div className="mb-2 flex items-center justify-between text-[11px] text-stone-300">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Eye className="h-3 w-3 text-stone-400" />
                        {reel.views}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => toggleLike(e, reel.id)}
                        aria-label={`Like ${reel.title}`}
                        className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 transition-colors hover:bg-white/20"
                      >
                        <Heart
                          className={`h-3 w-3 transition-colors ${
                            isLiked ? 'fill-[#D97706] text-[#D97706]' : 'text-stone-300'
                          }`}
                        />
                        <span className={isLiked ? 'text-[#F59E0B]' : ''}>{reel.likes}</span>
                      </button>
                    </div>
                    <span className="text-[10px] uppercase tracking-wider text-[#D97706]">
                      9:16 Reel
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl font-semibold leading-tight text-[#F5F5F4]">
                    {reel.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-stone-300">{reel.subtitle}</p>

                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-stone-400">
                    <span className="flex items-center gap-1.5 truncate">
                      <Camera className="h-3 w-3 shrink-0 text-[#D97706]" />
                      <span className="truncate">{reel.credit}</span>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Reel Lightbox Player Modal */}
      {activeReel && activeReelIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          onClick={() => setActiveReelIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border border-stone-800 bg-[#1C1917] shadow-2xl md:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveReelIndex(null)}
              aria-label="Close reel preview"
              className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-stone-700 bg-[#12100E]/85 text-[#F5F5F4] transition-colors hover:border-[#D97706] hover:text-[#D97706]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* 9:16 Video/Motion Stage */}
            <div className="relative flex aspect-[9/16] max-h-[78vh] w-full items-center justify-center overflow-hidden bg-[#12100E] md:col-span-6 md:aspect-auto md:h-[580px]">
              <img
                src={activeReel.image}
                alt={activeReel.title}
                className={`h-full w-full object-cover ${
                  isPlaying ? 'animate-ken-burns' : ''
                }`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100E]/90 via-transparent to-[#12100E]/40" />

              {/* Top Active Progress */}
              <div className="absolute inset-x-4 top-4 flex items-center gap-1.5">
                {REELS_DATA.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Jump to reel ${idx + 1}`}
                    onClick={() => {
                      setActiveReelIndex(idx);
                      setIsPlaying(true);
                    }}
                    className="h-1 flex-1 overflow-hidden rounded-full bg-white/25"
                  >
                    <div
                      className={`h-full bg-[#D97706] ${
                        idx < activeReelIndex
                          ? 'w-full'
                          : idx === activeReelIndex && isPlaying
                            ? 'animate-progress-reel'
                            : idx === activeReelIndex
                              ? 'w-1/2'
                              : 'w-0'
                      }`}
                    />
                  </button>
                ))}
              </div>

              {/* Play/Pause & Prev/Next Controls */}
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#12100E]/80 px-3.5 py-1.5 text-xs font-medium text-[#F5F5F4] backdrop-blur-md hover:border-[#D97706]"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#D97706]" />
                      <span>Pause Preview</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#D97706]" />
                      <span>Resume Preview</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous reel"
                    onClick={() =>
                      setActiveReelIndex(
                        (activeReelIndex - 1 + REELS_DATA.length) % REELS_DATA.length
                      )
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#12100E]/80 text-[#F5F5F4] hover:border-[#D97706]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next reel"
                    onClick={() =>
                      setActiveReelIndex((activeReelIndex + 1) % REELS_DATA.length)
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#12100E]/80 text-[#F5F5F4] hover:border-[#D97706]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Editorial Behind-the-Scenes Details */}
            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D97706]/30 bg-[#D97706]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#D97706]">
                  <Film className="h-3 w-3" />
                  On-Site Food &amp; Reel Shoot
                </span>

                <h3 className="mt-4 font-editorial text-3xl font-semibold text-[#F5F5F4] sm:text-4xl">
                  {activeReel.title}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-widest text-stone-400">
                  {activeReel.subtitle} &bull; {activeReel.duration}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-stone-300">
                  {activeReel.caption}
                </p>

                <div className="mt-6 space-y-2.5 rounded-2xl border border-stone-800 bg-[#12100E]/70 p-4 text-xs">
                  <div className="flex items-center justify-between text-stone-400">
                    <span>Photography Credit</span>
                    <span className="font-semibold text-[#F5F5F4]">{activeReel.credit}</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-400">
                    <span>Production Spec</span>
                    <span className="font-medium text-stone-200">{activeReel.cameraSpec}</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-400">
                    <span>Engagement</span>
                    <span className="font-medium text-[#D97706]">
                      {activeReel.views} views &bull; {activeReel.likes} likes
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-stone-800 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    onOrderFromReel(activeReel.featuredMenuItemId);
                    setActiveReelIndex(null);
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D97706] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#12100E] transition-colors hover:bg-[#F59E0B]"
                >
                  <Utensils className="h-3.5 w-3.5" />
                  <span>Customise &amp; Pre-Order</span>
                </button>
                <a
                  href="#menus"
                  onClick={() => {
                    onSelectCourseFromReel(activeReel.courseLink);
                    setActiveReelIndex(null);
                  }}
                  className="inline-flex items-center justify-center rounded-full border border-stone-700 px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-stone-200 transition-colors hover:border-[#D97706] hover:text-[#D97706]"
                >
                  {activeReel.courseLink}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
