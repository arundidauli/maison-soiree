import { Eye, Heart } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { useStore } from '../../context/StoreContext';
import type { Product } from '../../types/store';
import { formatINR } from '../../utils/format';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { navigateTo, addToCart, wishlist, toggleWishlist, setQuickViewProduct } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  const hasColorOptions = product.colors.length > 0;
  const optionsList = hasColorOptions ? product.colors : product.sizes;
  const [selectedOption, setSelectedOption] = useState(optionsList[0] || '');

  const handleQuickAdd = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: !hasColorOptions && selectedOption ? selectedOption : product.sizes[0] || 'Standard',
      color: hasColorOptions && selectedOption ? selectedOption : product.colors[0] || 'Signature',
      quantity: 1,
    });
  };

  return (
    <article className="group flex flex-col bg-transparent">
      {/* Image Container */}
      <div
        onClick={() => navigateTo('product-detail', { product })}
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#F3ECE1] cursor-pointer"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className={`w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105 ${
            product.images[1] ? 'group-hover:opacity-0' : ''
          }`}
        />

        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate view`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
          />
        )}

        {/* Subtle Top Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#FAF7F2]/92 backdrop-blur-xs text-[#1E1C1A] px-3 py-1 text-[10px] uppercase tracking-[0.18em]">
            {product.badge}
          </span>
        )}

        {/* Top-Right Action Stack (Wishlist + Quick View) */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id, product.name);
            }}
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className="w-9 h-9 bg-[#FAF7F2]/90 backdrop-blur-xs flex items-center justify-center text-[#1E1C1A] hover:text-[#5A1E2B] transition-colors cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isWishlisted ? 'fill-[#5A1E2B] text-[#5A1E2B]' : 'stroke-[1.5]'
              }`}
            />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            aria-label={`Quick view ${product.name}`}
            className="w-9 h-9 bg-[#FAF7F2]/90 backdrop-blur-xs hidden sm:flex items-center justify-center text-[#1E1C1A] hover:text-[#5A1E2B] opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
          >
            <Eye className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>

        {/* Quick Add Overlay Bar */}
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hidden sm:block">
          <button
            onClick={handleQuickAdd}
            className="w-full py-3 bg-[#1E1C1A]/95 hover:bg-[#5A1E2B] text-[#FAF7F2] text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer"
          >
            Add to Bag — {formatINR(product.price)}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="pt-4 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h3
              onClick={() => navigateTo('product-detail', { product })}
              className="font-serif-editorial text-xl text-[#1E1C1A] group-hover:text-[#5A1E2B] transition-colors cursor-pointer leading-snug"
            >
              {product.name}
            </h3>
            <div className="text-right flex-shrink-0">
              <span className="text-sm font-medium text-[#1E1C1A]">{formatINR(product.price)}</span>
              {product.compareAtPrice && (
                <span className="block text-[11px] text-[#6B645C] line-through">
                  {formatINR(product.compareAtPrice)}
                </span>
              )}
            </div>
          </div>

          <p className="text-xs text-[#6B645C] mt-1.5 line-clamp-2 leading-relaxed">
            {product.subtitle}
          </p>
        </div>

        {/* Available Options Preview & Mobile Add Button */}
        <div className="mt-3.5 pt-3 border-t border-[#DFD5C7]/70 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {optionsList.slice(0, 3).map((opt) => (
              <button
                key={opt}
                onClick={() => setSelectedOption(opt)}
                className={`text-[10px] px-2 py-0.5 border transition-colors cursor-pointer ${
                  selectedOption === opt
                    ? 'border-[#5A1E2B] text-[#5A1E2B] bg-[#F3ECE1]'
                    : 'border-[#DFD5C7] text-[#6B645C] hover:border-[#1E1C1A]/40'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          <button
            onClick={handleQuickAdd}
            className="sm:hidden text-[11px] uppercase tracking-[0.14em] text-[#5A1E2B] font-medium underline underline-offset-4 cursor-pointer flex-shrink-0"
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  );
}
