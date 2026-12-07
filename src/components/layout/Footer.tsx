import { Instagram, MessageCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function Footer() {
  const { navigateTo, showToast } = useStore();

  return (
    <footer className="bg-[#1E1C1A] text-[#FAF7F2] pt-16 pb-12 border-t border-[#332F2C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#FAF7F2]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h3 className="font-serif-editorial text-3xl tracking-[0.12em] uppercase text-[#FAF7F2]">
                Maison Soirée
              </h3>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#C89B96] mt-1">
                Intimate Living &amp; Gifting
              </p>
            </div>
            <p className="text-sm text-[#FAF7F2]/75 leading-relaxed max-w-sm font-light">
              Thoughtfully curated private-evening kits, pure satin sleepwear, and botanical
              fragrances designed to help adult couples slow down and reconnect.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  showToast('Opening @maisonsoiree.in on Instagram');
                }}
                className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#FAF7F2]/80 hover:text-[#C89B96] transition-colors"
              >
                <Instagram className="w-4 h-4" /> Instagram
              </a>
              <span className="text-[#FAF7F2]/25">|</span>
              <a
                href="#whatsapp"
                onClick={(e) => {
                  e.preventDefault();
                  showToast('WhatsApp Concierge: +91 98204 51190');
                }}
                className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#FAF7F2]/80 hover:text-[#C89B96] transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Support
              </a>
            </div>
          </div>

          {/* Curated Collections */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#C89B96] font-medium">
              Collections
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/75 font-light">
              <li>
                <button
                  onClick={() => navigateTo('couple-kits')}
                  className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Curated Couple Kits
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('build-kit')}
                  className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Build Your Own Kit
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('for-her')}
                  className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Satin Sleepwear &amp; Lingerie
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('for-him')}
                  className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Loungewear For Him
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('accessories')}
                  className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Fragrances, Candles &amp; Gifts
                </button>
              </li>
            </ul>
          </div>

          {/* Client Care */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#C89B96] font-medium">
              Client Care
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/75 font-light">
              <li>
                <button
                  onClick={() => navigateTo('about')}
                  className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('contact')}
                  className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('faq')}
                  className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('shipping')}
                  className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Shipping Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('shipping')}
                  className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Returns &amp; Refunds
                </button>
              </li>
            </ul>
          </div>

          {/* Privacy & Trust */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#C89B96] font-medium">
              Privacy &amp; Compliance
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/75 font-light">
              <li>
                <button
                  onClick={() => navigateTo('privacy')}
                  className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('terms')}
                  className="hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
              </li>
            </ul>
            <div className="pt-3 border-t border-[#FAF7F2]/10">
              <p className="text-xs text-[#FAF7F2]/60 leading-relaxed">
                18+ Adult Lifestyle Store. All parcels ship in plain, unbranded outer boxes with
                privacy-conscious handling.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/50">
          <p>© {new Date().getFullYear()} Maison Soirée Lifestyle Pvt. Ltd. All rights reserved.</p>
          <p>Crafted in India • Discreet Nationwide Delivery</p>
        </div>
      </div>
    </footer>
  );
}
