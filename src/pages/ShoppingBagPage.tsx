import { Minus, Plus, ShieldCheck, ShoppingBag, Sparkles, Trash2, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export function ShoppingBagPage() {
  const {
    cart,
    bagTotals,
    appliedCoupon,
    applyCouponCode,
    removeCoupon,
    updateCartQty,
    removeFromCart,
    navigateTo,
  } = useStore();

  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');

  const handleApplyCoupon = (e: FormEvent) => {
    e.preventDefault();
    const res = applyCouponCode(couponCode);
    if (res.ok) {
      setCouponError('');
      setCouponCode('');
    } else {
      setCouponError(res.error ?? 'Invalid code.');
    }
  };

  return (
    <div className="pb-24">
      <div className="bg-[#F3ECE1] border-b border-[#DFD5C7] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-xs uppercase tracking-[0.24em] text-[#5A1E2B] mb-2">
            Review Selection
          </p>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#1E1C1A]">
            Shopping Bag
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-12">
        {cart.length === 0 ? (
          <div className="py-20 text-center max-w-md mx-auto">
            <ShoppingBag className="w-10 h-10 text-[#6B645C]/50 mx-auto mb-4 stroke-[1.2]" />
            <h2 className="font-serif-editorial text-3xl text-[#1E1C1A] mb-2">
              Your shopping bag is empty
            </h2>
            <p className="text-sm text-[#6B645C] mb-8">
              Discover our curated private-time kits or create a custom box tailored to your
              evening.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => navigateTo('couple-kits')}
                className="px-7 py-3.5 bg-[#5A1E2B] hover:bg-[#461520] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Explore Couple Kits
              </button>
              <button
                onClick={() => navigateTo('build-kit')}
                className="px-7 py-3.5 border border-[#1E1C1A] hover:bg-[#1E1C1A] hover:text-[#FAF7F2] text-[#1E1C1A] text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Build Your Own Kit
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Cart Items Table */}
            <div className="lg:col-span-8 space-y-6">
              {/* Free Shipping Banner */}
              <div className="bg-[#F3ECE1] border border-[#DFD5C7] p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  {bagTotals.freeShippingRemaining === 0 ? (
                    <span className="text-[#5A1E2B] font-medium flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" /> Your order qualifies for complimentary
                      discreet express shipping.
                    </span>
                  ) : (
                    <span className="text-[#6B645C]">
                      Add{' '}
                      <strong className="text-[#1E1C1A]">
                        {formatINR(bagTotals.freeShippingRemaining)}
                      </strong>{' '}
                      more to unlock complimentary discreet express shipping.
                    </span>
                  )}
                  <span className="text-[#6B645C]">{bagTotals.freeShippingProgress}%</span>
                </div>
                <div className="w-full h-1 bg-[#EAE0D2]">
                  <div
                    className="h-full bg-[#5A1E2B] transition-all duration-500"
                    style={{ width: `${bagTotals.freeShippingProgress}%` }}
                  />
                </div>
              </div>

              {cart.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex flex-col sm:flex-row gap-5 p-5 bg-white border border-[#DFD5C7]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-28 object-cover bg-[#F3ECE1] flex-shrink-0"
                  />
                  <div className="flex-grow">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className="font-serif-editorial text-2xl text-[#1E1C1A]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#6B645C] mt-1">
                          {[item.color, item.size].filter(Boolean).join(' • ')}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.cartKey)}
                        className="text-xs text-[#6B645C] hover:text-[#5A1E2B] flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" /> Remove
                      </button>
                    </div>

                    {item.isCustomKit && item.customSummary && (
                      <div className="mt-3 p-3 bg-[#FAF7F2] border border-[#DFD5C7] text-xs text-[#6B645C]">
                        <p className="font-medium text-[#1E1C1A] mb-1">Custom Kit Contents:</p>
                        <p>{item.customSummary.items.join(' • ')}</p>
                        {item.customSummary.note && (
                          <p className="italic mt-1">Note: “{item.customSummary.note}”</p>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#DFD5C7]/60">
                      <div className="flex items-center border border-[#DFD5C7]">
                        <button
                          onClick={() => updateCartQty(item.cartKey, -1)}
                          aria-label="Decrease quantity"
                          className="p-2 hover:bg-[#F3ECE1] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-4 text-xs font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQty(item.cartKey, 1)}
                          aria-label="Increase quantity"
                          className="p-2 hover:bg-[#F3ECE1] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-base font-medium text-[#1E1C1A]">
                        {formatINR(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary & Coupon */}
            <div className="lg:col-span-4 bg-[#F3ECE1] border border-[#DFD5C7] p-6 space-y-6 lg:sticky lg:top-28">
              <h2 className="font-serif-editorial text-2xl text-[#1E1C1A] pb-3 border-b border-[#DFD5C7]">
                Order Summary
              </h2>

              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <label className="block text-xs uppercase tracking-[0.14em] text-[#6B645C]">
                  Gift or Privilege Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="e.g. SOIREE10"
                    className="flex-grow px-3.5 py-2.5 bg-white border border-[#DFD5C7] text-xs uppercase tracking-wider focus:outline-none focus:border-[#5A1E2B]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[#1E1C1A] hover:bg-[#5A1E2B] text-[#FAF7F2] text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-[11px] text-[#5A1E2B]">{couponError}</p>}
                {appliedCoupon && (
                  <div className="flex items-center justify-between text-[11px] text-[#5A1E2B] font-medium bg-[#FAF7F2] px-3 py-1.5 border border-[#DFD5C7]">
                    <span>
                      {appliedCoupon.code} applied ({appliedCoupon.label})
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      aria-label="Remove coupon"
                      className="text-[#6B645C] hover:text-[#1E1C1A] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </form>

              <div className="space-y-3 text-sm pt-2 border-t border-[#DFD5C7]">
                <div className="flex justify-between text-[#6B645C]">
                  <span>Subtotal</span>
                  <span>{formatINR(bagTotals.subtotal)}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-[#5A1E2B]">
                    <span>Privilege Discount ({appliedCoupon.code})</span>
                    <span>-{formatINR(bagTotals.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#6B645C]">
                  <span>Discreet Delivery</span>
                  <span>
                    {bagTotals.deliveryCharge === 0
                      ? 'Complimentary'
                      : formatINR(bagTotals.deliveryCharge)}
                  </span>
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-[#DFD5C7]">
                  <span className="text-xs uppercase tracking-[0.18em] font-medium">
                    Final Total
                  </span>
                  <span className="font-serif-editorial text-3xl text-[#1E1C1A]">
                    {formatINR(bagTotals.finalTotal)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => navigateTo('checkout')}
                className="w-full py-4 bg-[#5A1E2B] hover:bg-[#461520] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
              >
                Proceed to Discreet Checkout
              </button>

              <div className="flex items-center gap-2 text-xs text-[#6B645C] pt-1">
                <ShieldCheck className="w-4 h-4 text-[#5A1E2B] flex-shrink-0" />
                <span>Plain outer carton • Neutral billing descriptor</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
