import React, { useState, useMemo } from 'react';
import {
  Award,
  Check,
  ChevronRight,
  Flame,
  Leaf,
  Plus,
  Search,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { MENU_COURSES, MENU_ITEMS } from '../data/menuData';
import { CartItem, DietaryFilter, MenuCourse, MenuItem } from '../types';

interface MenuSectionProps {
  activeCourse: MenuCourse;
  onCourseChange: (course: MenuCourse) => void;
  onOpenBookingModal: () => void;
  onSelectMenuItem: (item: MenuItem) => void;
  onQuickAddItem: (cartItem: CartItem) => void;
}

const DIETARY_FILTERS: DietaryFilter[] = ['All', 'Vegetarian', 'Gluten-Free'];

export const MenuSection: React.FC<MenuSectionProps> = ({
  activeCourse,
  onCourseChange,
  onOpenBookingModal,
  onSelectMenuItem,
  onQuickAddItem,
}) => {
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('All');
  const [chefPicksOnly, setChefPicksOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesFilters = (item: MenuItem) => {
    if (dietaryFilter !== 'All' && !item.dietary.includes(dietaryFilter)) {
      return false;
    }
    if (chefPicksOnly && !item.chefPick) {
      return false;
    }
    if (normalizedQuery) {
      const hay = `${item.name} ${item.description} ${item.provenance}`.toLowerCase();
      if (!hay.includes(normalizedQuery)) return false;
    }
    return true;
  };

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(
      (item) => item.course === activeCourse && matchesFilters(item)
    );
  }, [activeCourse, dietaryFilter, chefPicksOnly, normalizedQuery]);

  const courseCounts = useMemo(() => {
    const counts: Record<MenuCourse, number> = {
      'Small Plates': 0,
      'Wood-Fired Mains': 0,
      'Signature Cocktails': 0,
      'Weekend Brunch': 0,
    };
    for (const item of MENU_ITEMS) {
      if (matchesFilters(item)) {
        counts[item.course] += 1;
      }
    }
    return counts;
  }, [dietaryFilter, chefPicksOnly, normalizedQuery]);

  const handleQuickAdd = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    const defaultVariant = item.variants?.[0];
    onQuickAddItem({
      cartKey: `${item.id}::${defaultVariant?.label ?? ''}::`,
      itemId: item.id,
      name: item.name,
      basePrice: item.price,
      unitPrice: item.price + (defaultVariant?.priceDelta ?? 0),
      quantity: 1,
      category: item.course,
      variantLabel: defaultVariant?.label,
      selectedAddOns: [],
    });
    setJustAddedId(item.id);
    setTimeout(() => setJustAddedId(null), 1300);
  };

  return (
    <section
      id="menus"
      className="scroll-mt-16 relative border-b border-stone-800/80 bg-[#12100E] py-20 sm:py-28"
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
              Select any dish or cocktail to inspect allergens, provenance, cooking preferences,
              or add directly to your table pre-order &amp; collection bag.
            </p>
          </div>

          {/* Dietary & Chef Pick Filters */}
          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-stone-400">
              Dietary Preferences &amp; Picks
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Dietary filter"
                className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-stone-800 bg-[#1C1917] p-1.5"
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

              <button
                type="button"
                aria-pressed={chefPicksOnly}
                onClick={() => setChefPicksOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                  chefPicksOnly
                    ? 'border-[#D97706] bg-[#D97706]/20 text-[#F59E0B]'
                    : 'border-stone-800 bg-[#1C1917] text-stone-300 hover:border-stone-700'
                }`}
              >
                <Award className="h-3.5 w-3.5 text-[#D97706]" />
                <span>Chef&apos;s Picks</span>
              </button>
            </div>
          </div>
        </div>

        {/* Course Tabs + Live Search Bar */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-b border-stone-800/80 pb-5 lg:flex-row lg:items-center">
          <div
            role="tablist"
            aria-label="Menu courses"
            className="flex flex-wrap gap-2 sm:gap-3"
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
                  <span>{course}</span>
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

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-stone-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ribeye, mezcal, truffle..."
              aria-label="Search menu items"
              className="w-full rounded-xl border border-stone-800 bg-[#1C1917] py-2.5 pl-10 pr-9 text-xs text-[#F5F5F4] placeholder-stone-500 focus:border-[#D97706] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-2.5 text-stone-400 hover:text-[#F5F5F4]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-stone-800 bg-[#1C1917] p-10 text-center">
            <p className="font-editorial text-2xl text-[#F5F5F4]">
              No matching dishes in {activeCourse}
            </p>
            <p className="mt-2 text-xs text-stone-400">
              Try clearing your search or switching dietary/course filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setDietaryFilter('All');
                setChefPicksOnly(false);
                setSearchQuery('');
              }}
              className="mt-4 rounded-full border border-[#D97706] px-4 py-2 text-xs font-semibold text-[#D97706] hover:bg-[#D97706] hover:text-[#12100E]"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div
            role="tabpanel"
            aria-label={activeCourse}
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {filteredItems.map((item) => {
              const isAdded = justAddedId === item.id;
              return (
                <article
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectMenuItem(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectMenuItem(item);
                    }
                  }}
                  className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-stone-800/90 bg-[#1C1917] p-6 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D97706]/70 hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)] focus:outline-none focus:ring-2 focus:ring-[#D97706]"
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

                  {/* Interactive Bottom Action Row */}
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-stone-800/80 pt-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-stone-400 transition-colors group-hover:text-stone-200">
                      <span>
                        {item.pairingNote
                          ? item.pairingNote
                          : 'Customise & view allergens'}
                      </span>
                      <ChevronRight className="h-3.5 w-3.5 text-[#D97706] transition-transform group-hover:translate-x-0.5" />
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(e, item)}
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider transition-all ${
                        isAdded
                          ? 'border-emerald-500 bg-emerald-500 text-[#12100E]'
                          : 'border-stone-700 bg-[#12100E] text-[#F5F5F4] hover:border-[#D97706] hover:bg-[#D97706] hover:text-[#12100E]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3 w-3" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom Menu Note & Booking CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-stone-800/80 bg-[#1C1917]/60 px-6 py-5 sm:flex-row sm:items-center">
          <div className="text-xs leading-relaxed text-stone-400 sm:text-sm">
            <span className="font-semibold text-[#F5F5F4]">Allergen &amp; Dietary Care:</span>{' '}
            Dishes marked <strong className="text-emerald-300">V</strong> are vegetarian;{' '}
            <strong className="text-amber-200">GF</strong> are prepared gluten-free. Click any
            item to customise preparation or pre-order for collection/dining.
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
