import React, { useState } from 'react';
import { Check, Gift, ShoppingBag, Sparkles } from 'lucide-react';
import { SHOP_PRODUCTS } from '../data/menuData';
import { CartItem, ShopProduct } from '../types';

interface ShopSectionProps {
  onAddToCart: (cartItem: CartItem) => void;
  onOpenOrderDrawer: () => void;
}

export const ShopSection: React.FC<ShopSectionProps> = ({
  onAddToCart,
  onOpenOrderDrawer,
}) => {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({
    'shop-voucher': 1, // £100 default
    'shop-tasting': 0,
    'shop-old-fashioned': 0,
  });
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const handleAddProduct = (product: ShopProduct) => {
    const optIdx = selectedOptions[product.id] ?? 0;
    const chosenOption = product.options?.[optIdx];
    const unitPrice = chosenOption ? chosenOption.price : product.price;
    const variantLabel = chosenOption?.label;
    const cartKey = `${product.id}::${variantLabel ?? ''}`;

    onAddToCart({
      cartKey,
      itemId: product.id,
      name: product.name,
      basePrice: unitPrice,
      unitPrice,
      quantity: 1,
      category: product.category,
      variantLabel,
      selectedAddOns: [],
      image: product.image,
    });

    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId(null), 1600);
  };

  return (
    <section
      id="experiences"
      className="scroll-mt-16 border-b border-stone-800/80 bg-[#12100E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D97706]">
              <Gift className="h-3.5 w-3.5" />
              <span>Cellar Shop &amp; Gift Experiences</span>
            </div>
            <h2 className="font-editorial text-4xl font-semibold text-[#F5F5F4] sm:text-5xl">
              Gift Bold Street Evenings &amp; Bottled Signatures
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-400 sm:text-base">
              Instant e-vouchers, wax-sealed tasting gift boxes, and bar-strength bottled
              cocktails available for collection or UK courier delivery.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenOrderDrawer}
            className="inline-flex items-center gap-2 self-start rounded-full border border-stone-700 bg-[#1C1917] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F5F4] transition-colors hover:border-[#D97706] hover:text-[#D97706] lg:self-auto"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#D97706]" />
            <span>Open Order Bag</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          {SHOP_PRODUCTS.map((product) => {
            const activeOptIdx = selectedOptions[product.id] ?? 0;
            const activeOpt = product.options?.[activeOptIdx];
            const displayPrice = activeOpt ? activeOpt.price : product.price;
            const isJustAdded = justAddedId === product.id;

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-stone-800/90 bg-[#1C1917] transition-all duration-300 hover:border-[#D97706]/50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-[#1C1917]/20 to-transparent" />
                    {product.badge && (
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full border border-[#D97706]/40 bg-[#12100E]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#F59E0B] backdrop-blur-md">
                        <Sparkles className="h-3 w-3" />
                        {product.badge}
                      </span>
                    )}
                    <span className="absolute bottom-3 left-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D97706]">
                      {product.category}
                    </span>
                  </div>

                  <div className="p-6 pb-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-editorial text-2xl font-semibold text-[#F5F5F4]">
                        {product.name}
                      </h3>
                      <span className="shrink-0 font-sans text-lg font-bold tabular-nums text-[#D97706]">
                        &pound;{displayPrice.toFixed(0)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-stone-400">
                      {product.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-stone-300">
                      {product.description}
                    </p>

                    {/* Selectable Option Pills */}
                    {product.options && (
                      <div className="mt-5">
                        <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-400">
                          Choose Option
                        </span>
                        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {product.options.map((opt, idx) => {
                            const active = idx === activeOptIdx;
                            return (
                              <button
                                key={opt.label}
                                type="button"
                                onClick={() =>
                                  setSelectedOptions((prev) => ({
                                    ...prev,
                                    [product.id]: idx,
                                  }))
                                }
                                className={`rounded-xl border px-3 py-2 text-left text-[11px] font-medium transition-all ${
                                  active
                                    ? 'border-[#D97706] bg-[#D97706]/20 text-[#F5F5F4]'
                                    : 'border-stone-800 bg-[#12100E]/75 text-stone-400 hover:border-stone-700 hover:text-stone-200'
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-6 pt-2">
                  <button
                    type="button"
                    onClick={() => handleAddProduct(product)}
                    className={`flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-bold uppercase tracking-[0.14em] transition-all ${
                      isJustAdded
                        ? 'bg-emerald-500 text-[#12100E]'
                        : 'bg-[#D97706] text-[#12100E] hover:bg-[#F59E0B]'
                    }`}
                  >
                    {isJustAdded ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Added to Order Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>Add to Bag &bull; &pound;{displayPrice.toFixed(0)}</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
