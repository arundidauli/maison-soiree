import { User, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { PageRoute } from '../../types/store';

const MOBILE_LINKS: { label: string; page: PageRoute; highlight?: boolean }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Shop All', page: 'shop-all' },
  { label: 'Couple Kits', page: 'couple-kits' },
  { label: 'Build Your Own Kit', page: 'build-kit', highlight: true },
  { label: 'For Her', page: 'for-her' },
  { label: 'For Him', page: 'for-him' },
  { label: 'Accessories & Fragrances', page: 'accessories' },
  { label: 'Our Story', page: 'about' },
  { label: 'Wishlist', page: 'wishlist' },
  { label: 'FAQ & Discreet Delivery', page: 'faq' },
  { label: 'Contact Us', page: 'contact' },
];

export function MobileNavDrawer() {
  const { mobileMenuOpen, setMobileMenuOpen, navigateTo, setAccountModalOpen } = useStore();

  if (!mobileMenuOpen) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label="Navigation menu" className="fixed inset-0 z-50 lg:hidden flex">
      <div
        className="fixed inset-0 bg-[#1E1C1A]/50 backdrop-blur-xs"
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className="relative w-80 max-w-[85vw] bg-[#FAF7F2] h-full flex flex-col justify-between p-6 overflow-y-auto shadow-2xl animate-fade-in">
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-[#DFD5C7]">
            <span className="font-serif-editorial text-2xl tracking-[0.12em] uppercase">
              Maison Soirée
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="p-2 text-[#1E1C1A] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="py-6 space-y-3.5">
            {MOBILE_LINKS.map((link) => (
              <button
                key={link.page}
                onClick={() => navigateTo(link.page)}
                className={`block w-full text-left py-1.5 text-sm uppercase tracking-[0.16em] cursor-pointer ${
                  link.highlight
                    ? 'text-[#5A1E2B] font-semibold'
                    : 'text-[#1E1C1A] hover:text-[#5A1E2B]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-[#DFD5C7] space-y-4">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setAccountModalOpen(true);
            }}
            className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-[#6B645C] hover:text-[#1E1C1A] cursor-pointer"
          >
            <User className="w-4 h-4" /> Member Account
          </button>
          <p className="text-xs text-[#6B645C] leading-relaxed">
            100% discreet outer packaging on every order across India.
          </p>
        </div>
      </div>
    </div>
  );
}
