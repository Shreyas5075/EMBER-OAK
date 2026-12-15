import { useState, useMemo } from 'react';
import { CalendarCheck, ShoppingBag } from 'lucide-react';
import { TopDemoBar } from './components/TopDemoBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { ReelsShowcase } from './components/ReelsShowcase';
import { ShopSection } from './components/ShopSection';
import { ReservationSection } from './components/ReservationSection';
import { PrivateDiningSection } from './components/PrivateDiningSection';
import { LocationFooter } from './components/LocationFooter';
import { ReservationModal } from './components/ReservationModal';
import { MenuItemModal } from './components/MenuItemModal';
import { OrderDrawer } from './components/OrderDrawer';
import { MENU_ITEMS } from './data/menuData';
import { CartItem, MenuCourse, MenuItem } from './types';

export function App() {
  const [showDemoBar, setShowDemoBar] = useState(true);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [activeCourse, setActiveCourse] = useState<MenuCourse>('Small Plates');
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderDrawerOpen, setOrderDrawerOpen] = useState(false);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (newItem: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.cartKey === newItem.cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === newItem.cartKey
            ? { ...i, quantity: i.quantity + newItem.quantity }
            : i
        );
      }
      return [...prev, newItem];
    });
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCartItems((prev) => prev.filter((i) => i.cartKey !== cartKey));
  };

  const handleOrderFromReel = (menuItemId: string) => {
    const found = MENU_ITEMS.find((m) => m.id === menuItemId);
    if (found) setSelectedMenuItem(found);
  };

  return (
    <div className="min-h-screen bg-[#12100E] text-[#F5F5F4] selection:bg-[#D97706]/30">
      {/* 1. Dismissible Top Demo Bar */}
      <TopDemoBar visible={showDemoBar} onDismiss={() => setShowDemoBar(false)} />

      {/* Sticky Editorial Navigation */}
      <Navbar
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenOrderDrawer={() => setOrderDrawerOpen(true)}
        onOpenBookingModal={() => setBookingModalOpen(true)}
      />

      {/* Main Content */}
      <main>
        {/* 2. Full-Bleed Culinary Hero */}
        <HeroSection
          onOpenBookingModal={() => setBookingModalOpen(true)}
          onSelectMenuItem={(item) => setSelectedMenuItem(item)}
        />

        {/* 3. Interactive Menu with Course Tabs, Search & Customisation */}
        <MenuSection
          activeCourse={activeCourse}
          onCourseChange={setActiveCourse}
          onOpenBookingModal={() => setBookingModalOpen(true)}
          onSelectMenuItem={(item) => setSelectedMenuItem(item)}
          onQuickAddItem={handleAddToCart}
        />

        {/* 4. Atmosphere & Reels 9:16 Showcase */}
        <ReelsShowcase
          onSelectCourseFromReel={(course) => setActiveCourse(course)}
          onOrderFromReel={handleOrderFromReel}
        />

        {/* 5. Cellar Shop, Gift Vouchers & Bottled Cocktails */}
        <ShopSection
          onAddToCart={handleAddToCart}
          onOpenOrderDrawer={() => setOrderDrawerOpen(true)}
        />

        {/* 6. Frictionless Inline Table Reservation Section */}
        <ReservationSection />

        {/* 7. Private Dining Estimator & Enquiry */}
        <PrivateDiningSection />
      </main>

      {/* Interactive Bold Street Map, 4.8★ Reviews & Footer */}
      <LocationFooter />

      {/* Reservation Modal */}
      <ReservationModal
        open={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />

      {/* Dish / Cocktail Customisation Modal */}
      <MenuItemModal
        item={selectedMenuItem}
        onClose={() => setSelectedMenuItem(null)}
        onAddToCart={handleAddToCart}
        onSelectPairedItem={(paired) => setSelectedMenuItem(paired)}
      />

      {/* Slide-Over Pre-Order, Collection & Gift Checkout Drawer */}
      <OrderDrawer
        open={orderDrawerOpen}
        items={cartItems}
        onClose={() => setOrderDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Mobile Floating Action Bar */}
      <div className="fixed bottom-4 left-4 right-4 z-30 flex gap-2 sm:hidden">
        <button
          type="button"
          onClick={() => setBookingModalOpen(true)}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D97706] py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#12100E] shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>Book a Table</span>
        </button>

        {cartCount > 0 && (
          <button
            type="button"
            onClick={() => setOrderDrawerOpen(true)}
            className="flex items-center justify-center gap-1.5 rounded-full border border-[#D97706] bg-[#1C1917] px-5 py-3.5 text-xs font-bold text-[#F59E0B] shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>{cartCount}</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
