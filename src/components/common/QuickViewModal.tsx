import { ArrowRight, Heart, Package, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    wishlist,
    toggleWishlist,
    navigateTo,
  } = useStore();

  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedColor(quickViewProduct.colors[0] || 'Signature');
      setSelectedSize(quickViewProduct.sizes[0] || 'Standard');
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const isWishlisted = wishlist.includes(quickViewProduct.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-50 bg-[#1E1C1A]/65 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setQuickViewProduct(null)}
    >
      <div
        className="bg-[#FAF7F2] border border-[#DFD5C7] max-w-3xl w-full grid grid-cols-1 md:grid-cols-12 overflow-hidden shadow-2xl animate-fade-in relative max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 w-9 h-9 bg-[#FAF7F2]/90 border border-[#DFD5C7] flex items-center justify-center text-[#1E1C1A] hover:text-[#5A1E2B] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="md:col-span-6 bg-[#F3ECE1] aspect-[4/5] md:aspect-auto">
          <img
            src={quickViewProduct.images[0]}
            alt={quickViewProduct.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto space-y-5">
          <div className="space-y-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#5A1E2B] mb-1">
                {quickViewProduct.collection}
              </p>
              <h2 id="quick-view-title" className="font-serif-editorial text-3xl text-[#1E1C1A]">
                {quickViewProduct.name}
              </h2>
              <div className="flex items-baseline gap-2.5 mt-2">
                <span className="text-lg font-medium text-[#1E1C1A]">
                  {formatINR(quickViewProduct.price)}
                </span>
                {quickViewProduct.compareAtPrice && (
                  <span className="text-xs text-[#6B645C] line-through">
                    {formatINR(quickViewProduct.compareAtPrice)}
                  </span>
                )}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#6B645C] leading-relaxed">
              {quickViewProduct.description}
            </p>

            {quickViewProduct.colors.length > 0 && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#1E1C1A] mb-2">
                  {quickViewProduct.optionsLabel || 'Option'}:{' '}
                  <span className="text-[#6B645C]">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                        selectedColor === c
                          ? 'border-[#5A1E2B] bg-[#5A1E2B] text-[#FAF7F2]'
                          : 'border-[#DFD5C7] bg-white text-[#1E1C1A]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {quickViewProduct.sizes.length > 0 && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#1E1C1A] mb-2">
                  Size: <span className="text-[#6B645C]">{selectedSize}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                        selectedSize === s
                          ? 'border-[#5A1E2B] bg-[#F3ECE1] text-[#5A1E2B] font-medium'
                          : 'border-[#DFD5C7] bg-white text-[#1E1C1A]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3 pt-3 border-t border-[#DFD5C7]">
            <div className="flex gap-2.5">
              <button
                onClick={() => {
                  addToCart({
                    id: quickViewProduct.id,
                    name: quickViewProduct.name,
                    price: quickViewProduct.price,
                    image: quickViewProduct.images[0],
                    size: selectedSize,
                    color: selectedColor,
                    quantity: 1,
                  });
                  setQuickViewProduct(null);
                }}
                className="flex-grow py-3.5 px-5 bg-[#5A1E2B] hover:bg-[#461520] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] font-medium transition-colors cursor-pointer"
              >
                Add to Bag — {formatINR(quickViewProduct.price)}
              </button>
              <button
                onClick={() => toggleWishlist(quickViewProduct.id, quickViewProduct.name)}
                aria-label="Save to wishlist"
                className="px-3.5 border border-[#DFD5C7] hover:border-[#1E1C1A] bg-white flex items-center justify-center cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? 'fill-[#5A1E2B] text-[#5A1E2B]' : 'stroke-[1.5]'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <span className="flex items-center gap-1.5 text-[#6B645C]">
                <Package className="w-3.5 h-3.5 text-[#5A1E2B]" /> Plain outer carton
              </span>
              <button
                onClick={() => navigateTo('product-detail', { product: quickViewProduct })}
                className="inline-flex items-center gap-1 text-[#5A1E2B] hover:text-[#1E1C1A] uppercase tracking-[0.14em] text-[11px] font-medium cursor-pointer"
              >
                Full Details <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
