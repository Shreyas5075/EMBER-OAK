import React, { useState, useEffect, useMemo } from 'react';
import {
  AlertCircle,
  Award,
  Check,
  Clock,
  Flame,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';
import { CartItem, MenuAddOn, MenuItem } from '../types';

interface MenuItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
  onSelectPairedItem: (item: MenuItem) => void;
}

export const MenuItemModal: React.FC<MenuItemModalProps> = ({
  item,
  onClose,
  onAddToCart,
  onSelectPairedItem,
}) => {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedAddOns, setSelectedAddOns] = useState<MenuAddOn[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  useEffect(() => {
    setSelectedVariantIdx(0);
    setSelectedAddOns([]);
    setQuantity(1);
    setNote('');
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  const pairedItem = useMemo(() => {
    if (!item?.pairedItemId) return null;
    return MENU_ITEMS.find((m) => m.id === item.pairedItemId) ?? null;
  }, [item]);

  if (!item) return null;

  const activeVariant = item.variants?.[selectedVariantIdx];
  const variantDelta = activeVariant?.priceDelta ?? 0;
  const addOnsTotal = selectedAddOns.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = item.price + variantDelta + addOnsTotal;
  const lineTotal = unitPrice * quantity;

  const toggleAddOn = (addOn: MenuAddOn) => {
    setSelectedAddOns((prev) =>
      prev.some((a) => a.id === addOn.id)
        ? prev.filter((a) => a.id !== addOn.id)
        : [...prev, addOn]
    );
  };

  const handleAdd = () => {
    const addOnKey = selectedAddOns
      .map((a) => a.id)
      .sort()
      .join(',');
    const cartKey = `${item.id}::${activeVariant?.label ?? ''}::${addOnKey}::${note.trim()}`;
    onAddToCart({
      cartKey,
      itemId: item.id,
      name: item.name,
      basePrice: item.price,
      unitPrice,
      quantity,
      category: item.course,
      variantLabel: activeVariant?.label,
      selectedAddOns,
      note: note.trim() || undefined,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/85 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-xl overflow-hidden rounded-3xl border border-stone-800 bg-[#1C1917] shadow-2xl"
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-stone-800 bg-[#151210] p-6">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D97706]">
                {item.course}
              </span>
              {item.chefPick && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#D97706]/40 bg-[#D97706]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F59E0B]">
                  <Award className="h-3 w-3" />
                  Chef&apos;s Pick
                </span>
              )}
              {item.woodFired && (
                <span className="inline-flex items-center gap-1 rounded-full border border-stone-700 bg-[#1C1917] px-2.5 py-0.5 text-[10px] font-medium text-stone-300">
                  <Flame className="h-3 w-3 text-[#D97706]" />
                  Wood-Fired
                </span>
              )}
            </div>

            <h2
              id="item-modal-title"
              className="font-editorial text-3xl font-semibold leading-tight text-[#F5F5F4]"
            >
              {item.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close item details"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stone-800 bg-[#1C1917] text-stone-300 transition-colors hover:border-[#D97706] hover:text-[#F5F5F4]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[70vh] space-y-6 overflow-y-auto p-6">
          <p className="text-sm leading-relaxed text-stone-300">{item.description}</p>

          {/* Provenance, Prep Time & Allergens */}
          <div className="grid grid-cols-1 gap-3 rounded-2xl border border-stone-800/90 bg-[#12100E]/75 p-4 text-xs sm:grid-cols-3">
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D97706]" />
              <div>
                <p className="font-semibold text-stone-300">Provenance</p>
                <p className="mt-0.5 text-stone-400">{item.provenance}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D97706]" />
              <div>
                <p className="font-semibold text-stone-300">Kitchen / Bar Time</p>
                <p className="mt-0.5 text-stone-400">{item.prepTime}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D97706]" />
              <div>
                <p className="font-semibold text-stone-300">Allergens</p>
                <p className="mt-0.5 text-stone-400">{item.allergens.join(', ')}</p>
              </div>
            </div>
          </div>

          {/* Variants */}
          {item.variants && item.variants.length > 0 && (
            <div>
              <span className="mb-2.5 block text-xs font-semibold uppercase tracking-[0.16em] text-stone-300">
                Customise Preparation
              </span>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {item.variants.map((variant, idx) => {
                  const active = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.label}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                        active
                          ? 'border-[#D97706] bg-[#D97706]/15 text-[#F5F5F4]'
                          : 'border-stone-800 bg-[#12100E]/70 text-stone-300 hover:border-stone-700'
                      }`}
                    >
                      <span>{variant.label}</span>
                      <span className="font-semibold text-[#D97706]">
                        {variant.priceDelta > 0 ? `+£${variant.priceDelta.toFixed(2)}` : 'Included'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Add-ons */}
          {item.addOns && item.addOns.length > 0 && (
            <div>
              <span className="mb-2.5 block text-xs font-semibold uppercase tracking-[0.16em] text-stone-300">
                Optional Sides &amp; Upgrades
              </span>
              <div className="space-y-2">
                {item.addOns.map((addOn) => {
                  const checked = selectedAddOns.some((a) => a.id === addOn.id);
                  return (
                    <button
                      key={addOn.id}
                      type="button"
                      onClick={() => toggleAddOn(addOn)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-xs transition-all ${
                        checked
                          ? 'border-[#D97706] bg-[#D97706]/15 text-[#F5F5F4]'
                          : 'border-stone-800 bg-[#12100E]/70 text-stone-300 hover:border-stone-700'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 font-medium">
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded border ${
                            checked
                              ? 'border-[#D97706] bg-[#D97706] text-[#12100E]'
                              : 'border-stone-600'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                        {addOn.label}
                      </span>
                      <span className="font-semibold tabular-nums text-[#D97706]">
                        {addOn.price > 0 ? `+£${addOn.price.toFixed(2)}` : 'Complimentary'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Kitchen Note */}
          <div>
            <label
              htmlFor="item-kitchen-note"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-stone-300"
            >
              Special Kitchen / Bar Note (Optional)
            </label>
            <input
              id="item-kitchen-note"
              type="text"
              placeholder="e.g. Sauce on the side, allergy alert, extra ice..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full rounded-xl border border-stone-800 bg-[#12100E] px-3.5 py-2.5 text-sm text-[#F5F5F4] placeholder-stone-500 focus:border-[#D97706] focus:outline-none"
            />
          </div>

          {/* Recommended Pairing */}
          {pairedItem && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#D97706]/30 bg-[#D97706]/10 p-4">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#F59E0B]">
                  <Sparkles className="h-3 w-3" />
                  Recommended Pairing
                </span>
                <p className="truncate text-sm font-semibold text-[#F5F5F4]">
                  {pairedItem.name}
                </p>
                <p className="text-xs text-stone-300">&pound;{pairedItem.price.toFixed(2)}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectPairedItem(pairedItem)}
                className="shrink-0 rounded-full border border-[#D97706] px-3.5 py-1.5 text-xs font-semibold text-[#F59E0B] transition-colors hover:bg-[#D97706] hover:text-[#12100E]"
              >
                Inspect Pairing
              </button>
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-800 bg-[#151210] px-6 py-4">
          <div className="flex items-center gap-2 rounded-full border border-stone-700 bg-[#12100E] p-1">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="flex h-8 w-8 items-center justify-center rounded-full text-stone-300 hover:bg-stone-800"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[2rem] text-center text-sm font-bold tabular-nums text-[#F5F5F4]">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQuantity((q) => Math.min(12, q + 1))}
              className="flex h-8 w-8 items-center justify-center rounded-full text-stone-300 hover:bg-stone-800"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D97706] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#12100E] shadow-[0_8px_24px_rgba(217,119,6,0.3)] transition-all hover:bg-[#F59E0B] sm:flex-initial"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Add to Order &bull; &pound;{lineTotal.toFixed(2)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
