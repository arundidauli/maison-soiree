import { Heart } from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';

export function WishlistPage() {
  const { wishlist, navigateTo } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="pb-24">
      <div className="bg-[#F3ECE1] border-b border-[#DFD5C7] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-xs uppercase tracking-[0.24em] text-[#5A1E2B] mb-2">
            Saved Favorites
          </p>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#1E1C1A]">
            Your Private Wishlist
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-12">
        {savedProducts.length === 0 ? (
          <div className="py-20 text-center max-w-md mx-auto">
            <Heart className="w-10 h-10 text-[#6B645C]/50 mx-auto mb-4 stroke-[1.2]" />
            <h2 className="font-serif-editorial text-3xl text-[#1E1C1A] mb-2">
              No saved pieces yet
            </h2>
            <p className="text-sm text-[#6B645C] mb-6">
              Tap the heart icon on any kit or garment to save ideas for future date nights and
              anniversaries.
            </p>
            <button
              onClick={() => navigateTo('shop-all')}
              className="px-8 py-3.5 bg-[#5A1E2B] hover:bg-[#461520] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              Explore Collections
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
