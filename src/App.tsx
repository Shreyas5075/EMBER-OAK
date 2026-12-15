import { useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import { TopDemoBar } from './components/TopDemoBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { ReelsShowcase } from './components/ReelsShowcase';
import { ReservationSection } from './components/ReservationSection';
import { PrivateDiningSection } from './components/PrivateDiningSection';
import { LocationFooter } from './components/LocationFooter';
import { ReservationModal } from './components/ReservationModal';
import { MenuCourse } from './types';

export function App() {
  const [showDemoBar, setShowDemoBar] = useState(true);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [activeCourse, setActiveCourse] = useState<MenuCourse>('Small Plates');

  return (
    <div className="min-h-screen bg-[#12100E] text-[#F5F5F4] selection:bg-[#D97706]/30">
      {/* 1. Dismissible Top Demo Bar */}
      <TopDemoBar visible={showDemoBar} onDismiss={() => setShowDemoBar(false)} />

      {/* Sticky Editorial Navigation */}
      <Navbar onOpenBookingModal={() => setBookingModalOpen(true)} />

      {/* Main Content */}
      <main>
        {/* 2. Full-Bleed Culinary Hero */}
        <HeroSection onOpenBookingModal={() => setBookingModalOpen(true)} />

        {/* 3. Interactive Menu with Course Tabs & Dietary Filters */}
        <MenuSection
          activeCourse={activeCourse}
          onCourseChange={setActiveCourse}
          onOpenBookingModal={() => setBookingModalOpen(true)}
        />

        {/* 4. Atmosphere & Reels 9:16 Showcase */}
        <ReelsShowcase onSelectCourseFromReel={(course) => setActiveCourse(course)} />

        {/* 5. Frictionless Inline Table Reservation Section */}
        <ReservationSection />

        {/* 6. Private Dining Estimator & Enquiry */}
        <PrivateDiningSection />
      </main>

      {/* 6b. Interactive Bold Street Map, 4.8★ Reviews & Footer */}
      <LocationFooter />

      {/* 5b. Frictionless Reservation Modal */}
      <ReservationModal
        open={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />

      {/* Mobile Floating Quick-Reserve Pill */}
      <div className="fixed bottom-4 left-4 right-4 z-30 sm:hidden">
        <button
          type="button"
          onClick={() => setBookingModalOpen(true)}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D97706] py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#12100E] shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>Book a Table &bull; Open Today</span>
        </button>
      </div>
    </div>
  );
}

export default App;
