import { Minus, Package, Plus, ShoppingBag, Sparkles, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';

export function ShoppingBagDrawer() {
  const {
    bagDrawerOpen,
    setBagDrawerOpen,
    cart,
    totalBagCount,
    bagTotals,
    appliedCoupon,
    updateCartQty,
    removeFromCart,
    navigateTo,
  } = useStore();

  if (!bagDrawerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="fixed inset-0 bg-[#1E1C1A]/55 backdrop-blur-xs"
        onClick={() => setBagDrawerOpen(false)}
      />
      <div className="relative w-full max-w-md bg-[#FAF7F2] h-full flex flex-col justify-between shadow-2xl animate-slide-in-right">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#DFD5C7] flex items-center justify-between bg-[#F3ECE1]">
          <div>
            <h3 className="font-serif-editorial text-2xl text-[#1E1C1A]">Your Shopping Bag</h3>
            <p className="text-xs text-[#6B645C]">
              {totalBagCount === 0
                ? 'Your bag is currently empty'
                : `${totalBagCount} ${totalBagCount === 1 ? 'piece' : 'pieces'} selected`}
            </p>
          </div>
          <button
            onClick={() => setBagDrawerOpen(false)}
            aria-label="Close shopping bag"
            className="p-2 text-[#1E1C1A] hover:text-[#5A1E2B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Discreet Express Shipping Progress */}
        {cart.length > 0 && (
          <div className="px-6 py-3 bg-[#FAF7F2] border-b border-[#DFD5C7]">
            <div className="flex items-center justify-between text-[11px] text-[#6B645C] mb-1.5">
              {bagTotals.freeShippingRemaining === 0 ? (
                <span className="text-[#5A1E2B] font-medium flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Complimentary discreet express shipping unlocked
                </span>
              ) : (
                <span>
                  Add <strong className="text-[#1E1C1A]">{formatINR(bagTotals.freeShippingRemaining)}</strong> for complimentary express shipping
                </span>
              )}
              <span>{bagTotals.freeShippingProgress}%</span>
            </div>
            <div className="w-full h-1 bg-[#EAE0D2] overflow-hidden">
              <div
                className="h-full bg-[#5A1E2B] transition-all duration-500"
                style={{ width: `${bagTotals.freeShippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#6B645C]/50 stroke-[1.2] mb-4" />
              <p className="font-serif-editorial text-2xl text-[#1E1C1A] mb-2">
                Nothing in your bag yet
              </p>
              <p className="text-sm text-[#6B645C] max-w-xs mb-6">
                Explore our ready-made couple kits or compose a custom evening box of your own.
              </p>
              <div className="space-y-3 w-full max-w-xs">
                <button
                  onClick={() => {
                    setBagDrawerOpen(false);
                    navigateTo('couple-kits');
                  }}
                  className="w-full py-3 bg-[#5A1E2B] hover:bg-[#461520] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
                >
                  Explore Couple Kits
                </button>
                <button
                  onClick={() => {
                    setBagDrawerOpen(false);
                    navigateTo('build-kit');
                  }}
                  className="w-full py-3 border border-[#1E1C1A] text-[#1E1C1A] hover:bg-[#1E1C1A] hover:text-[#FAF7F2] text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
                >
                  Create Your Own Kit
                </button>
              </div>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartKey}
                className="flex gap-4 pb-6 border-b border-[#DFD5C7] last:border-none"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-24 object-cover bg-[#F3ECE1] flex-shrink-0"
                />
                <div className="flex-grow min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-serif-editorial text-lg text-[#1E1C1A] leading-snug">
                      {item.name}
                    </h4>
                    <button
                      onClick={() => removeFromCart(item.cartKey)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#6B645C] hover:text-[#5A1E2B] p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {!item.isCustomKit ? (
                    <p className="text-xs text-[#6B645C] mt-0.5">
                      {[item.color, item.size].filter(Boolean).join(' • ')}
                    </p>
                  ) : (
                    <p className="text-xs text-[#5A1E2B] mt-0.5">
                      Custom Curated Kit ({item.customSummary?.itemCount || 4} items)
                    </p>
                  )}

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-[#DFD5C7] bg-[#FAF7F2]">
                      <button
                        onClick={() => updateCartQty(item.cartKey, -1)}
                        aria-label="Decrease quantity"
                        className="p-1.5 text-[#1E1C1A] hover:bg-[#F3ECE1] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQty(item.cartKey, 1)}
                        aria-label="Increase quantity"
                        className="p-1.5 text-[#1E1C1A] hover:bg-[#F3ECE1] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="text-sm font-medium text-[#1E1C1A]">
                      {formatINR(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {cart.length > 0 && (
          <div className="p-6 bg-[#F3ECE1] border-t border-[#DFD5C7] space-y-4">
            <div className="flex items-center gap-2 text-xs text-[#6B645C]">
              <Package className="w-4 h-4 text-[#5A1E2B] flex-shrink-0" />
              <span>Ships in plain, unbranded outer packaging.</span>
            </div>

            {appliedCoupon && (
              <div className="flex justify-between items-center text-xs text-[#5A1E2B] font-medium">
                <span>Privilege ({appliedCoupon.code})</span>
                <span>-{formatINR(bagTotals.discountAmount)}</span>
              </div>
            )}

            <div className="flex justify-between items-baseline">
              <span className="text-xs uppercase tracking-[0.16em] text-[#6B645C]">Subtotal</span>
              <span className="font-serif-editorial text-2xl text-[#1E1C1A]">
                {formatINR(bagTotals.subtotal - bagTotals.discountAmount)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  setBagDrawerOpen(false);
                  navigateTo('bag');
                }}
                className="py-3 px-4 border border-[#1E1C1A] text-[#1E1C1A] hover:bg-[#1E1C1A] hover:text-[#FAF7F2] text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                View Bag
              </button>
              <button
                onClick={() => {
                  setBagDrawerOpen(false);
                  navigateTo('checkout');
                }}
                className="py-3 px-4 bg-[#5A1E2B] hover:bg-[#461520] text-[#FAF7F2] text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
