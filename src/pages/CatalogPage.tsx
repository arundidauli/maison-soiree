import { ArrowUpDown, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProductCard } from '../components/product/ProductCard';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS_LIST, PRODUCTS } from '../data/catalog';
import type { CollectionName } from '../types/store';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const PAGE_HEADERS: Record<string, { eyebrow: string; title: string; desc: string }> = {
  'shop-all': {
    eyebrow: 'Complete Collection',
    title: 'Shop All Essentials',
    desc: 'Explore every curated kit, pure satin garment, botanical perfume, and intimate gift in one calm space.',
  },
  'couple-kits': {
    eyebrow: 'Curated Boxes',
    title: 'Couple Experience Kits',
    desc: 'Thoughtfully paired boxes designed to take the guesswork out of planning a memorable night together.',
  },
  'for-her': {
    eyebrow: 'Intimate Wardrobe',
    title: 'For Her',
    desc: 'Fluid bias-cut satins, delicate French lace, and sunlit resort pieces designed for effortless comfort.',
  },
  'for-him': {
    eyebrow: 'Evening Comfort',
    title: 'For Him',
    desc: 'Breathable micro-modal and mulberry silk loungewear crafted for relaxed evenings at home.',
  },
  accessories: {
    eyebrow: 'Sensory & Gifting',
    title: 'Fragrances, Ambience & Accessories',
    desc: 'Close-to-the-skin perfumes, warm massage candles, silk blindfolds, and artisanal chocolates.',
  },
};

export function CatalogPage() {
  const { currentPage, catalogFilter, setCatalogFilter } = useStore();
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const currentHeader = PAGE_HEADERS[currentPage] || PAGE_HEADERS['shop-all'];

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (catalogFilter.category !== 'all') {
      list = list.filter((p) => p.category === catalogFilter.category);
    }
    if (catalogFilter.collection !== 'all') {
      list = list.filter((p) => p.collection === catalogFilter.collection);
    }
    if (catalogFilter.experience !== 'all') {
      list = list.filter((p) => p.experienceTag === catalogFilter.experience);
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [catalogFilter, sortBy]);

  const isDefaultAll =
    catalogFilter.category === 'all' &&
    catalogFilter.collection === 'all' &&
    catalogFilter.experience === 'all';

  const allCollections: CollectionName[] = ['Couple Kits', ...COLLECTIONS_LIST];

  return (
    <div className="pb-24">
      {/* Editorial Page Header */}
      <div className="bg-[#F3ECE1] border-b border-[#DFD5C7] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-xs uppercase tracking-[0.24em] text-[#5A1E2B] mb-2">
            {currentHeader.eyebrow}
          </p>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl text-[#1E1C1A] mb-4">
            {catalogFilter.experience !== 'all' ? catalogFilter.experience : currentHeader.title}
          </h1>
          <p className="text-sm sm:text-base text-[#6B645C] max-w-2xl leading-relaxed">
            {currentHeader.desc}
          </p>
        </div>
      </div>

      {/* Filter & Sort Toolbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#DFD5C7]">
          {/* Collection Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            <button
              onClick={() =>
                setCatalogFilter({ category: 'all', collection: 'all', experience: 'all' })
              }
              className={`px-4 py-2 text-xs uppercase tracking-[0.14em] whitespace-nowrap cursor-pointer transition-colors ${
                isDefaultAll
                  ? 'bg-[#1E1C1A] text-[#FAF7F2]'
                  : 'bg-white border border-[#DFD5C7] text-[#6B645C] hover:text-[#1E1C1A]'
              }`}
            >
              All ({PRODUCTS.length})
            </button>
            {allCollections.map((col) => (
              <button
                key={col}
                onClick={() =>
                  setCatalogFilter({ category: 'all', collection: col, experience: 'all' })
                }
                className={`px-4 py-2 text-xs uppercase tracking-[0.14em] whitespace-nowrap cursor-pointer transition-colors ${
                  catalogFilter.collection === col
                    ? 'bg-[#5A1E2B] text-[#FAF7F2]'
                    : 'bg-white border border-[#DFD5C7] text-[#6B645C] hover:text-[#1E1C1A]'
                }`}
              >
                {col}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-4 self-end md:self-auto">
            <span className="text-xs text-[#6B645C] hidden sm:inline">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </span>
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-[#6B645C]" />
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-white border border-[#DFD5C7] px-3.5 py-2 text-xs uppercase tracking-[0.12em] text-[#1E1C1A] focus:outline-none focus:border-[#5A1E2B]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Experience / Category Pill */}
        {(catalogFilter.experience !== 'all' || catalogFilter.category !== 'all') && (
          <div className="pt-4 flex items-center gap-2 text-xs">
            <span className="text-[#6B645C] uppercase tracking-[0.14em]">Active Filter:</span>
            <button
              onClick={() =>
                setCatalogFilter({ category: 'all', collection: 'all', experience: 'all' })
              }
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F3ECE1] border border-[#5A1E2B]/40 text-[#5A1E2B] cursor-pointer hover:bg-[#EAE0D2]"
            >
              <span>
                {catalogFilter.experience !== 'all'
                  ? catalogFilter.experience
                  : currentHeader.title}
              </span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-serif-editorial text-2xl text-[#1E1C1A] mb-3">
              No pieces match this exact filter.
            </p>
            <button
              onClick={() =>
                setCatalogFilter({ category: 'all', collection: 'all', experience: 'all' })
              }
              className="px-6 py-3 bg-[#5A1E2B] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 pt-10">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
