import React, { useState, useMemo } from 'react';
import { Award, Flame, Leaf, Sparkles, UtensilsCrossed } from 'lucide-react';
import { MENU_COURSES, MENU_ITEMS } from '../data/menuData';
import { DietaryFilter, MenuCourse } from '../types';

interface MenuSectionProps {
  activeCourse: MenuCourse;
  onCourseChange: (course: MenuCourse) => void;
  onOpenBookingModal: () => void;
}

const DIETARY_FILTERS: DietaryFilter[] = ['All', 'Vegetarian', 'Gluten-Free'];

export const MenuSection: React.FC<MenuSectionProps> = ({
  activeCourse,
  onCourseChange,
  onOpenBookingModal,
}) => {
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('All');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (item.course !== activeCourse) return false;
      if (dietaryFilter === 'All') return true;
      return item.dietary.includes(dietaryFilter);
    });
  }, [activeCourse, dietaryFilter]);

  const courseCounts = useMemo(() => {
    const counts: Record<MenuCourse, number> = {
      'Small Plates': 0,
      'Wood-Fired Mains': 0,
      'Signature Cocktails': 0,
      'Weekend Brunch': 0,
    };
    for (const item of MENU_ITEMS) {
      if (dietaryFilter === 'All' || item.dietary.includes(dietaryFilter)) {
        counts[item.course] += 1;
      }
    }
    return counts;
  }, [dietaryFilter]);

  return (
    <section
      id="menus"
      className="relative border-b border-stone-800/80 bg-[#12100E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-stone-800/90 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D97706]">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              <span>Seasonal Kitchen &amp; Bar</span>
            </div>
            <h2 className="font-editorial text-4xl font-semibold text-[#F5F5F4] sm:text-5xl">
              From the Oak Hearth &amp; Cellar
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-400 sm:text-base">
              Locally sourced across Lancashire, Cheshire, and the North West coast—cooked over
              seasoned English oak and paired with small-batch house infusions.
            </p>
          </div>

          {/* Dietary Filter Pills */}
          <div className="flex flex-col items-start gap-2 lg:items-end">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-stone-400">
              Dietary Preferences
            </span>
            <div
              role="group"
              aria-label="Dietary filter"
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-stone-800 bg-[#1C1917] p-1.5"
            >
              {DIETARY_FILTERS.map((filter) => {
                const isActive = dietaryFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setDietaryFilter(filter)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all ${
                      isActive
                        ? 'bg-[#D97706] text-[#12100E] shadow-sm'
                        : 'text-stone-300 hover:bg-stone-800/70 hover:text-[#F5F5F4]'
                    }`}
                  >
                    {filter === 'Vegetarian' && <Leaf className="h-3 w-3" />}
                    {filter === 'Gluten-Free' && <Sparkles className="h-3 w-3" />}
                    <span>{filter}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Course Tabs */}
        <div
          role="tablist"
          aria-label="Menu courses"
          className="mt-8 flex flex-wrap gap-2 border-b border-stone-800/80 pb-4 sm:gap-3"
        >
          {MENU_COURSES.map((course) => {
            const isSelected = activeCourse === course;
            const count = courseCounts[course];
            return (
              <button
                key={course}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => onCourseChange(course)}
                className={`group relative flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all sm:px-5 sm:py-3 ${
                  isSelected
                    ? 'border-[#D97706] bg-[#1C1917] text-[#F5F5F4] shadow-[0_0_24px_rgba(217,119,6,0.12)]'
                    : 'border-stone-800/80 bg-[#161311] text-stone-400 hover:border-stone-700 hover:text-stone-200'
                }`}
              >
                <span className={isSelected ? 'text-[#F5F5F4]' : ''}>{course}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                    isSelected
                      ? 'bg-[#D97706]/20 text-[#D97706]'
                      : 'bg-stone-800 text-stone-400 group-hover:text-stone-300'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        <div
          role="tabpanel"
          aria-label={activeCourse}
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-stone-800/90 bg-[#1C1917] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D97706]/50 hover:shadow-[0_16px_40px_rgba(0,0,0,0.4)]"
            >
              <div>
                {/* Top Meta Badges */}
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {item.chefPick && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#D97706]/40 bg-[#D97706]/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B]">
                        <Award className="h-3 w-3" />
                        Chef&apos;s Pick
                      </span>
                    )}
                    {item.woodFired && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-stone-700/80 bg-[#12100E]/70 px-2.5 py-0.5 text-[11px] font-medium text-stone-300">
                        <Flame className="h-3 w-3 text-[#D97706]" />
                        Wood-Fired
                      </span>
                    )}
                  </div>

                  {/* Dietary badges */}
                  <div className="flex items-center gap-1.5">
                    {item.dietary.includes('Vegetarian') && (
                      <span
                        title="Vegetarian"
                        className="rounded-md border border-emerald-800/60 bg-emerald-950/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300"
                      >
                        V
                      </span>
                    )}
                    {item.dietary.includes('Gluten-Free') && (
                      <span
                        title="Gluten-Free"
                        className="rounded-md border border-amber-800/60 bg-amber-950/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-200"
                      >
                        GF
                      </span>
                    )}
                  </div>
                </div>

                {/* Title & Price */}
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-editorial text-2xl font-semibold leading-snug text-[#F5F5F4] transition-colors group-hover:text-[#F59E0B]">
                    {item.name}
                  </h3>
                  <span className="shrink-0 font-sans text-lg font-semibold tabular-nums text-[#D97706]">
                    &pound;{item.price.toFixed(2)}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-stone-300">
                  {item.description}
                </p>
              </div>

              {item.pairingNote && (
                <div className="mt-4 border-t border-stone-800/80 pt-3 text-xs font-medium text-stone-400">
                  <span className="text-[#D97706]">Sommelier Note:</span> {item.pairingNote}
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Bottom Menu Note & Booking CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-stone-800/80 bg-[#1C1917]/60 px-6 py-5 sm:flex-row sm:items-center">
          <div className="text-xs leading-relaxed text-stone-400 sm:text-sm">
            <span className="font-semibold text-[#F5F5F4]">Allergen &amp; Dietary Care:</span>{' '}
            Dishes marked <strong className="text-emerald-300">V</strong> are vegetarian;{' '}
            <strong className="text-amber-200">GF</strong> are prepared gluten-free. A discretionary
            10% service charge supports our kitchen and bar team directly.
          </div>
          <button
            type="button"
            onClick={onOpenBookingModal}
            className="shrink-0 rounded-full border border-[#D97706] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D97706] transition-all hover:bg-[#D97706] hover:text-[#12100E]"
          >
            Reserve for {activeCourse}
          </button>
        </div>
      </div>
    </section>
  );
};
