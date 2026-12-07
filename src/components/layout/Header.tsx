import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '../../context/StoreContext';
import type { PageRoute } from '../../types/store';
import { formatINR } from '../../utils/format';

const NAV_ITEMS: { label: string; page: PageRoute }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Shop All', page: 'shop-all' },
  { label: 'Couple Kits', page: 'couple-kits' },
  { label: 'Build a Kit', page: 'build-kit' },
  { label: 'For Her', page: 'for-her' },
  { label: 'For Him', page: 'for-him' },
  { label: 'Accessories', page: 'accessories' },
  { label: 'Our Story', page: 'about' },
];

const QUICK_SEARCH_TERMS = ['Satin', 'Kit', 'Candle', 'Parfum', 'Silk', 'Truffles'];

export function Header() {
  const {
    currentPage,
    navigateTo,
    setMobileMenuOpen,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
    searchResults,
    setAccountModalOpen,
    wishlist,
    setBagDrawerOpen,
    totalBagCount,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b border-[#DFD5C7] ${
        scrolled
          ? 'bg-[#FAF7F2]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(30,28,26,0.05)]'
          : 'bg-[#FAF7F2]/95 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Hamburger Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="p-2 -ml-2 text-[#1E1C1A] hover:text-[#5A1E2B] transition-colors cursor-pointer"
            >
              <Menu className="w-6 h-6 stroke-[1.5]" />
            </button>
          </div>

          {/* Brand Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={() => navigateTo('home')}
              className="text-left group cursor-pointer focus:outline-none"
            >
              <span className="font-serif-editorial text-2xl sm:text-3xl tracking-[0.12em] uppercase text-[#1E1C1A] block leading-none group-hover:text-[#5A1E2B] transition-colors">
                Maison Soirée
              </span>
              <span className="text-[9px] uppercase tracking-[0.28em] text-[#6B645C] block mt-1">
                Intimate Living &amp; Gifting
              </span>
            </button>
          </div>

          {/* Desktop Center Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center space-x-6 xl:space-x-7">
            {NAV_ITEMS.map((nav) => {
              const isActive = currentPage === nav.page;
              return (
                <button
                  key={nav.page}
                  onClick={() => navigateTo(nav.page)}
                  className={`text-[11px] uppercase tracking-[0.16em] py-1.5 transition-colors relative cursor-pointer ${
                    isActive
                      ? 'text-[#5A1E2B] font-medium'
                      : 'text-[#1E1C1A]/80 hover:text-[#5A1E2B]'
                  }`}
                >
                  {nav.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#5A1E2B]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Utility Icons */}
          <div className="flex items-center space-x-1.5 sm:space-x-3">
            <button
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle search"
              aria-expanded={searchOpen}
              className={`p-2 transition-colors cursor-pointer ${
                searchOpen ? 'text-[#5A1E2B]' : 'text-[#1E1C1A] hover:text-[#5A1E2B]'
              }`}
            >
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>

            <button
              onClick={() => setAccountModalOpen(true)}
              aria-label="Member account"
              className="hidden sm:inline-flex p-2 text-[#1E1C1A] hover:text-[#5A1E2B] transition-colors cursor-pointer"
            >
              <User className="w-5 h-5 stroke-[1.5]" />
            </button>

            <button
              onClick={() => navigateTo('wishlist')}
              aria-label={`Wishlist (${wishlist.length} saved)`}
              className="relative p-2 text-[#1E1C1A] hover:text-[#5A1E2B] transition-colors cursor-pointer"
            >
              <Heart className="w-5 h-5 stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#5A1E2B]" />
              )}
            </button>

            <button
              onClick={() => setBagDrawerOpen(true)}
              aria-label={`Shopping bag (${totalBagCount} items)`}
              className="relative p-2 text-[#1E1C1A] hover:text-[#5A1E2B] transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              {totalBagCount > 0 && (
                <span className="text-[11px] font-medium bg-[#5A1E2B] text-[#FAF7F2] min-w-[20px] h-5 px-1 flex items-center justify-center rounded-full">
                  {totalBagCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#DFD5C7] bg-[#F3ECE1] animate-fade-in">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-[#6B645C] mr-3 flex-shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }
                }}
                placeholder="Search couple kits, satin sleepwear, perfumes, candles..."
                className="w-full bg-transparent border-b border-[#1E1C1A]/30 focus:border-[#5A1E2B] py-2.5 text-base text-[#1E1C1A] placeholder-[#6B645C] focus:outline-none"
              />
              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
                aria-label="Close search"
                className="p-2 text-[#6B645C] hover:text-[#1E1C1A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!searchQuery.trim() ? (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#6B645C] mr-1">
                  Popular:
                </span>
                {QUICK_SEARCH_TERMS.map((term) => (
                  <button
                    key={term}
                    onClick={() => setSearchQuery(term)}
                    className="px-3 py-1 bg-[#FAF7F2] border border-[#DFD5C7] hover:border-[#5A1E2B] text-xs text-[#1E1C1A] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            ) : (
              <div className="mt-6">
                {searchResults.length === 0 ? (
                  <p className="text-sm text-[#6B645C]">
                    No items found matching “{searchQuery}”. Try searching for “Satin”, “Kit”,
                    “Candle”, or “Perfume”.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-80 overflow-y-auto pr-1">
                    {searchResults.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => navigateTo('product-detail', { product: item })}
                        className="flex items-center gap-3 p-2.5 bg-[#FAF7F2] border border-[#DFD5C7] hover:border-[#5A1E2B] text-left transition-colors cursor-pointer"
                      >
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-14 h-16 object-cover flex-shrink-0 bg-[#EAE0D2]"
                        />
                        <div className="min-w-0">
                          <p className="font-serif-editorial text-base text-[#1E1C1A] truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#6B645C]">{item.collection}</p>
                          <p className="text-xs font-medium text-[#5A1E2B] mt-1">
                            {formatINR(item.price)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
