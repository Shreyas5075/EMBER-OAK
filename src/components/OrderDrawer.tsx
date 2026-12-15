import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Clock,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Utensils,
  X,
} from 'lucide-react';
import { CartItem } from '../types';

interface OrderDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

type FulfillmentMode = 'Table Pre-Order' | 'Bold St. Collection' | 'Gift / Courier';

const PICKUP_WINDOWS = ['In 25 mins', '18:30', '19:30', '20:30'];

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>('Table Pre-Order');
  const [pickupTime, setPickupTime] = useState<string>('In 25 mins');
  const [tipRate, setTipRate] = useState<number>(0.1);
  const [promoInput, setPromoInput] = useState<string>('');
  const [promoApplied, setPromoApplied] = useState<boolean>(false);
  const [customerName, setCustomerName] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [orderRef, setOrderRef] = useState<string | null>(null);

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

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const discountedSubtotal = subtotal - discount;
  const tipAmount = discountedSubtotal * tipRate;
  const grandTotal = discountedSubtotal + tipAmount;

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'BOLD10') {
      setPromoApplied(true);
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim() || items.length === 0) return;
    const ref = `EO-ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(ref);
    onClearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Order and checkout bag"
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-stone-800 bg-[#151210] text-[#F5F5F4] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-800 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#D97706]" />
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#F5F5F4]">
                Your Ember &amp; Oak Order
              </h2>
              <p className="text-[11px] text-stone-400">
                {items.reduce((acc, i) => acc + i.quantity, 0)} items &bull; 74 Bold Street,
                L1
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-800 bg-[#1C1917] text-stone-300 hover:border-[#D97706] hover:text-[#F5F5F4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderRef ? (
            <div className="rounded-2xl border border-[#D97706]/40 bg-[#1C1917] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-950/60 text-emerald-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
                Order Confirmed &bull; {orderRef}
              </p>
              <h3 className="mt-1 font-editorial text-3xl font-semibold text-[#F5F5F4]">
                Thank you, {customerName.split(' ')[0]}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-stone-300">
                Receipt sent to <strong className="text-[#F5F5F4]">{customerEmail}</strong>.
                Mode: <strong className="text-[#F59E0B]">{fulfillment}</strong>
                {fulfillment === 'Bold St. Collection' ? ` (${pickupTime})` : ''}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderRef(null);
                  onClose();
                }}
                className="mt-6 w-full rounded-full bg-[#D97706] py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#12100E] hover:bg-[#F59E0B]"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-stone-800 bg-[#1C1917] text-[#D97706]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#F5F5F4]">
                Your order bag is empty
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-stone-400">
                Click any dish or signature cocktail in the menu to customise and pre-order, or
                add gift vouchers &amp; bottled cocktails from our Cellar Shop.
              </p>
              <a
                href="#menus"
                onClick={onClose}
                className="mt-6 rounded-full border border-[#D97706] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#D97706] hover:bg-[#D97706] hover:text-[#12100E]"
              >
                Browse Menu
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Fulfillment Switch */}
              <div>
                <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-400">
                  Fulfillment Option
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'Table Pre-Order', icon: Utensils },
                      { id: 'Bold St. Collection', icon: Clock },
                      { id: 'Gift / Courier', icon: Gift },
                    ] as const
                  ).map(({ id, icon: Icon }) => {
                    const active = fulfillment === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setFulfillment(id)}
                        className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-center text-[11px] font-semibold transition-all ${
                          active
                            ? 'border-[#D97706] bg-[#D97706]/15 text-[#F59E0B]'
                            : 'border-stone-800 bg-[#1C1917] text-stone-400 hover:border-stone-700'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{id}</span>
                      </button>
                    );
                  })}
                </div>

                {fulfillment === 'Bold St. Collection' && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {PICKUP_WINDOWS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setPickupTime(slot)}
                        className={`rounded-full border px-3 py-1 text-[11px] font-medium ${
                          pickupTime === slot
                            ? 'border-[#D97706] bg-[#D97706] text-[#12100E]'
                            : 'border-stone-800 bg-[#1C1917] text-stone-300'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Cart Items */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.cartKey}
                    className="rounded-2xl border border-stone-800 bg-[#1C1917] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#D97706]">
                          {item.category}
                        </p>
                        <h4 className="font-editorial text-xl font-semibold text-[#F5F5F4]">
                          {item.name}
                        </h4>
                        {item.variantLabel && (
                          <p className="mt-0.5 text-xs text-stone-400">
                            {item.variantLabel}
                          </p>
                        )}
                        {item.selectedAddOns.length > 0 && (
                          <p className="mt-0.5 text-xs text-stone-400">
                            + {item.selectedAddOns.map((a) => a.label).join(', ')}
                          </p>
                        )}
                        {item.note && (
                          <p className="mt-1 text-[11px] italic text-amber-200/80">
                            Note: &ldquo;{item.note}&rdquo;
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => onRemoveItem(item.cartKey)}
                        className="text-stone-500 transition-colors hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-stone-700 bg-[#12100E] px-1.5 py-0.5">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => onUpdateQty(item.cartKey, -1)}
                          className="p-1 text-stone-300 hover:text-[#F5F5F4]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[1.25rem] text-center text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => onUpdateQty(item.cartKey, 1)}
                          className="p-1 text-stone-300 hover:text-[#F5F5F4]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-bold tabular-nums text-[#D97706]">
                        &pound;{(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-stone-500" />
                    <input
                      type="text"
                      placeholder="Promo code (try BOLD10)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="w-full rounded-xl border border-stone-800 bg-[#1C1917] py-2 pl-8 pr-3 text-xs text-[#F5F5F4] placeholder-stone-500 focus:border-[#D97706] focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="rounded-xl border border-stone-700 bg-[#1C1917] px-4 py-2 text-xs font-semibold text-stone-200 hover:border-[#D97706]"
                  >
                    {promoApplied ? 'Applied' : 'Apply'}
                  </button>
                </div>
                {promoApplied && (
                  <p className="mt-1 text-[11px] font-medium text-emerald-400">
                    BOLD10 applied — 10% hospitality discount unlocked.
                  </p>
                )}
              </div>

              {/* Kitchen & Bar Tip */}
              <div>
                <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-400">
                  Kitchen &amp; Bar Team Gratuity
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'No Tip', rate: 0 },
                    { label: '10%', rate: 0.1 },
                    { label: '12.5%', rate: 0.125 },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setTipRate(opt.rate)}
                      className={`rounded-xl border py-2 text-xs font-semibold ${
                        tipRate === opt.rate
                          ? 'border-[#D97706] bg-[#D97706]/20 text-[#F59E0B]'
                          : 'border-stone-800 bg-[#1C1917] text-stone-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Checkout Details */}
              <form id="drawer-checkout-form" onSubmit={handleCheckout} className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded-xl border border-stone-800 bg-[#1C1917] px-3.5 py-2.5 text-sm text-[#F5F5F4] placeholder-stone-500 focus:border-[#D97706] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  placeholder="Email for Order / Voucher Receipt *"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full rounded-xl border border-stone-800 bg-[#1C1917] px-3.5 py-2.5 text-sm text-[#F5F5F4] placeholder-stone-500 focus:border-[#D97706] focus:outline-none"
                />
              </form>
            </div>
          )}
        </div>

        {/* Totals & Checkout Footer */}
        {items.length > 0 && !orderRef && (
          <div className="border-t border-stone-800 bg-[#1C1917] px-6 py-4">
            <div className="space-y-1.5 text-xs text-stone-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="tabular-nums text-stone-200">&pound;{subtotal.toFixed(2)}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-emerald-400">
                  <span>BOLD10 Discount (10%)</span>
                  <span className="tabular-nums">-&pound;{discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Team Tip ({(tipRate * 100).toFixed(1).replace('.0', '')}%)</span>
                <span className="tabular-nums text-stone-200">&pound;{tipAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-stone-800 pt-2 text-base font-bold text-[#F5F5F4]">
                <span>Total</span>
                <span className="tabular-nums text-[#D97706]">&pound;{grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="drawer-checkout-form"
              className="mt-4 w-full rounded-full bg-[#D97706] py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#12100E] shadow-[0_8px_24px_rgba(217,119,6,0.3)] transition-colors hover:bg-[#F59E0B]"
            >
              Complete Order &bull; &pound;{grandTotal.toFixed(2)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
