import { ChevronLeft, ChevronRight, Heart, Minus, Package, Plus, Ruler } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProductCard } from '../components/product/ProductCard';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import { formatINR } from '../utils/format';

export function ProductDetailPage() {
  const {
    selectedProduct,
    navigateTo,
    addToCart,
    wishlist,
    toggleWishlist,
    setSizeGuideOpen,
  } = useStore();

  const product = selectedProduct ?? PRODUCTS[0];

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'Standard');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || 'Signature');
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState('details');

  useEffect(() => {
    setActiveImgIdx(0);
    setSelectedSize(product.sizes[0] || 'Standard');
    setSelectedColor(product.colors[0] || 'Signature');
    setQuantity(1);
  }, [product]);

  const isWishlisted = wishlist.includes(product.id);
  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.collection === product.collection || p.featuredKit),
  ).slice(0, 4);

  const isApparel = product.category === 'for-her' || product.category === 'for-him';

  return (
    <div className="pb-24">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6">
        <div className="flex items-center gap-2 text-xs text-[#6B645C]">
          <button onClick={() => navigateTo('home')} className="hover:text-[#1E1C1A] cursor-pointer">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button
            onClick={() =>
              navigateTo('shop-all', { filter: { collection: product.collection } })
            }
            className="hover:text-[#1E1C1A] cursor-pointer"
          >
            {product.collection}
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1E1C1A] truncate">{product.name}</span>
        </div>
      </div>

      {/* Main Product Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/5] bg-[#F3ECE1] overflow-hidden group">
              <img
                src={product.images[activeImgIdx] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setActiveImgIdx(
                        (prev) => (prev - 1 + product.images.length) % product.images.length,
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#FAF7F2]/85 hover:bg-[#FAF7F2] flex items-center justify-center text-[#1E1C1A] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() =>
                      setActiveImgIdx((prev) => (prev + 1) % product.images.length)
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#FAF7F2]/85 hover:bg-[#FAF7F2] flex items-center justify-center text-[#1E1C1A] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIdx(idx)}
                    className={`aspect-[4/5] overflow-hidden border-2 cursor-pointer transition-opacity ${
                      activeImgIdx === idx
                        ? 'border-[#5A1E2B] opacity-100'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details & Purchase Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#5A1E2B] mb-2">
                {product.collection}
              </p>
              <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl text-[#1E1C1A] leading-tight">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-3 mt-3">
                <span className="text-xl font-medium text-[#1E1C1A]">
                  {formatINR(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-sm text-[#6B645C] line-through">
                    {formatINR(product.compareAtPrice)}
                  </span>
                )}
                <span className="text-xs text-[#6B645C]">(Inclusive of all taxes)</span>
              </div>
            </div>

            <p className="text-sm text-[#6B645C] leading-relaxed font-light">
              {product.description}
            </p>

            {/* Color / Scent Variant Selector */}
            {product.colors.length > 0 && (
              <div className="pt-2">
                <label className="block text-xs uppercase tracking-[0.16em] text-[#1E1C1A] mb-2.5">
                  {product.optionsLabel || 'Option'}:{' '}
                  <span className="text-[#6B645C] font-normal">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 text-xs border transition-colors cursor-pointer ${
                        selectedColor === color
                          ? 'border-[#5A1E2B] bg-[#5A1E2B] text-[#FAF7F2]'
                          : 'border-[#DFD5C7] bg-white text-[#1E1C1A] hover:border-[#1E1C1A]'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {product.sizes.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <label className="text-xs uppercase tracking-[0.16em] text-[#1E1C1A]">
                    Size: <span className="text-[#6B645C] font-normal">{selectedSize}</span>
                  </label>
                  {isApparel && (
                    <button
                      type="button"
                      onClick={() => setSizeGuideOpen(true)}
                      className="inline-flex items-center gap-1 text-[11px] text-[#5A1E2B] hover:text-[#1E1C1A] underline underline-offset-4 cursor-pointer"
                    >
                      <Ruler className="w-3.5 h-3.5" /> Size &amp; Fit Guide
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[3rem] px-3.5 py-2.5 text-xs border transition-colors cursor-pointer ${
                        selectedSize === size
                          ? 'border-[#5A1E2B] bg-[#F3ECE1] text-[#5A1E2B] font-medium'
                          : 'border-[#DFD5C7] bg-white text-[#1E1C1A] hover:border-[#1E1C1A]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Add to Bag */}
            <div className="pt-4 space-y-3">
              <div className="flex gap-3">
                <div className="flex items-center border border-[#DFD5C7] bg-white">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3.5 py-3.5 text-[#1E1C1A] hover:bg-[#F3ECE1] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-sm font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="px-3.5 py-3.5 text-[#1E1C1A] hover:bg-[#F3ECE1] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  onClick={() =>
                    addToCart({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.images[0],
                      size: selectedSize,
                      color: selectedColor,
                      quantity,
                    })
                  }
                  className="flex-grow py-4 px-6 bg-[#5A1E2B] hover:bg-[#461520] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
                >
                  Add to Bag — {formatINR(product.price * quantity)}
                </button>
              </div>

              <button
                onClick={() => toggleWishlist(product.id, product.name)}
                className="w-full py-3.5 px-6 border border-[#DFD5C7] hover:border-[#1E1C1A] bg-white text-[#1E1C1A] text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? 'fill-[#5A1E2B] text-[#5A1E2B]' : 'stroke-[1.5]'
                  }`}
                />
                {isWishlisted ? 'Saved in Your Wishlist' : 'Save to Wishlist'}
              </button>
            </div>

            {/* Discreet Assurance Strip */}
            <div className="p-4 bg-[#F3ECE1] border border-[#DFD5C7] flex items-start gap-3">
              <Package className="w-5 h-5 text-[#5A1E2B] flex-shrink-0 mt-0.5 stroke-[1.5]" />
              <div className="text-xs text-[#6B645C] leading-relaxed">
                <strong className="text-[#1E1C1A] font-medium">Discreet Packaging Included:</strong>{' '}
                Shipped in a plain, unbranded outer box with zero product descriptions on the
                exterior shipping label.
              </div>
            </div>

            {/* Expandable Details Accordions */}
            <div className="border-t border-[#DFD5C7] divide-y divide-[#DFD5C7]">
              {[
                {
                  key: 'details',
                  title: 'What’s Included & Details',
                  content: (
                    <ul className="list-disc pl-4 space-y-1.5 text-xs text-[#6B645C]">
                      {product.details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  ),
                },
                {
                  key: 'materials',
                  title: 'Materials & Care Instructions',
                  content: (
                    <div className="space-y-2 text-xs text-[#6B645C] leading-relaxed">
                      <p>
                        <strong className="text-[#1E1C1A]">Composition:</strong> {product.materials}
                      </p>
                      <p>
                        <strong className="text-[#1E1C1A]">Care:</strong> {product.care}
                      </p>
                    </div>
                  ),
                },
                {
                  key: 'shipping',
                  title: 'Shipping & Discreet Delivery',
                  content: (
                    <p className="text-xs text-[#6B645C] leading-relaxed">
                      {product.shipping} Complimentary express shipping on orders above ₹4,999 across
                      India.
                    </p>
                  ),
                },
              ].map((acc) => (
                <div key={acc.key} className="py-4">
                  <button
                    onClick={() => setOpenAccordion(openAccordion === acc.key ? '' : acc.key)}
                    className="w-full flex items-center justify-between text-left text-xs uppercase tracking-[0.16em] text-[#1E1C1A] font-medium cursor-pointer"
                  >
                    <span>{acc.title}</span>
                    {openAccordion === acc.key ? (
                      <Minus className="w-4 h-4 text-[#6B645C]" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#6B645C]" />
                    )}
                  </button>
                  {openAccordion === acc.key && <div className="pt-3">{acc.content}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Recommendations */}
        <div className="mt-24 pt-16 border-t border-[#DFD5C7]">
          <p className="text-xs uppercase tracking-[0.22em] text-[#5A1E2B] mb-2">
            Thoughtfully Paired
          </p>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl text-[#1E1C1A] mb-10">
            Complete the Evening
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
