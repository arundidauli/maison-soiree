import { ArrowRight, Eye, Gift, Lock, Package, ShieldCheck, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { InteractiveKitStudio } from '../components/kit/InteractiveKitStudio';
import { ProductCard } from '../components/product/ProductCard';
import { useStore } from '../context/StoreContext';
import { IMAGES } from '../data/assets';
import { COLLECTIONS_LIST, EXPERIENCE_CATEGORIES, PRODUCTS } from '../data/catalog';
import { formatINR } from '../utils/format';

export function HomePage() {
  const { navigateTo, showToast } = useStore();
  const [activeCollectionTab, setActiveCollectionTab] = useState(COLLECTIONS_LIST[0]);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const featuredKits = PRODUCTS.filter((p) => p.featuredKit);
  const collectionProducts = PRODUCTS.filter((p) => p.collection === activeCollectionTab);
  const signatureTrunk = featuredKits[featuredKits.length - 1];

  return (
    <div>
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="relative min-h-[82vh] lg:min-h-[88vh] flex items-center overflow-hidden bg-[#1E1C1A]">
        <img
          src={IMAGES.hero}
          alt="Warm romantic evening atmosphere with satin fabrics, candles, and perfume"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E1C1A]/90 via-[#1E1C1A]/55 to-[#1E1C1A]/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-12">
          <div className="max-w-2xl text-[#FAF7F2] animate-fade-in">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C89B96] mb-5">
              Curated Private-Time Experiences
            </p>
            <h1 className="font-serif-editorial text-5xl sm:text-6xl lg:text-7xl font-normal leading-[1.06] tracking-tight mb-6">
              Make Time for Each Other.
            </h1>
            <p className="text-base sm:text-lg text-[#FAF7F2]/85 font-light leading-relaxed mb-10 max-w-xl">
              Everything you need for a little time together, thoughtfully brought into one
              beautiful box.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigateTo('couple-kits')}
                className="px-8 py-4 bg-[#FAF7F2] hover:bg-[#F3ECE1] text-[#1E1C1A] text-xs uppercase tracking-[0.2em] font-medium transition-colors text-center cursor-pointer inline-flex items-center justify-center gap-2.5 group"
              >
                <span>Explore Couple Kits</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => navigateTo('build-kit')}
                className="px-8 py-4 bg-[#5A1E2B]/90 hover:bg-[#5A1E2B] border border-[#FAF7F2]/30 text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-medium transition-colors text-center cursor-pointer"
              >
                Create Your Own Kit
              </button>
            </div>
          </div>

          {/* Floating Editorial Atelier Spotlight */}
          {signatureTrunk && (
            <button
              onClick={() => navigateTo('product-detail', { product: signatureTrunk })}
              className="hidden lg:flex items-center gap-4 p-4 bg-[#FAF7F2]/10 hover:bg-[#FAF7F2]/16 backdrop-blur-md border border-[#FAF7F2]/20 text-left text-[#FAF7F2] max-w-xs transition-all cursor-pointer group"
            >
              <img
                src={signatureTrunk.images[0]}
                alt={signatureTrunk.name}
                className="w-16 h-20 object-cover flex-shrink-0 border border-[#FAF7F2]/20"
              />
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C89B96] mb-1">
                  Atelier Highlight
                </p>
                <p className="font-serif-editorial text-lg leading-tight truncate">
                  {signatureTrunk.name}
                </p>
                <p className="text-xs text-[#FAF7F2]/80 mt-1 flex items-center gap-1.5">
                  <span>{formatINR(signatureTrunk.price)}</span>
                  <span>•</span>
                  <span className="underline underline-offset-4 group-hover:text-[#C89B96]">
                    Discover
                  </span>
                </p>
              </div>
            </button>
          )}
        </div>
      </section>

      {/* EDITORIAL TRUST BAR */}
      <div className="bg-[#F3ECE1] border-b border-[#DFD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 text-[11px] uppercase tracking-[0.16em] text-[#6B645C]">
          <div className="flex items-center gap-2.5">
            <Package className="w-4 h-4 text-[#5A1E2B] flex-shrink-0 stroke-[1.5]" />
            <span>Plain Unbranded Outer Carton</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-[#5A1E2B] flex-shrink-0 stroke-[1.5]" />
            <span>Neutral Card Descriptor</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#5A1E2B] flex-shrink-0 stroke-[1.5]" />
            <span>10% Off 3+ Piece Custom Kits</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#5A1E2B] flex-shrink-0 stroke-[1.5]" />
            <span>Free Express Shipping ₹4,999+</span>
          </div>
        </div>
      </div>

      {/* 2. SHOP BY EXPERIENCE (6 Editorial Categories) */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#5A1E2B] mb-2">
              01 — Curated Moods
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl text-[#1E1C1A]">
              Shop by Experience
            </h2>
          </div>
          <p className="text-sm text-[#6B645C] max-w-md leading-relaxed">
            Whether you are planning an unhurried evening at home or packing for a quiet weekend
            away, begin with the mood you wish to create.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {EXPERIENCE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigateTo('shop-all', { filter: { experience: cat.id } })}
              className="group relative aspect-[4/3] overflow-hidden bg-[#F3ECE1] cursor-pointer text-left"
            >
              <img
                src={cat.image}
                alt={cat.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1C1A]/85 via-[#1E1C1A]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-[#FAF7F2]">
                <h3 className="font-serif-editorial text-2xl sm:text-3xl mb-1.5 flex items-center justify-between">
                  <span>{cat.title}</span>
                  <ArrowRight className="w-4 h-4 opacity-75 group-hover:translate-x-1.5 transition-transform" />
                </h3>
                <p className="text-xs text-[#FAF7F2]/80 font-light leading-relaxed">{cat.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. FEATURED COUPLE KITS */}
      <section className="py-20 lg:py-28 bg-[#F3ECE1] border-y border-[#DFD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.22em] text-[#5A1E2B] mb-3">
              02 — Ready-to-Gift Boxes
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl text-[#1E1C1A] mb-4">
              Signature Couple Kits
            </h2>
            <p className="text-sm sm:text-base text-[#6B645C] leading-relaxed">
              Harmoniously paired essentials nestled in keepsake linen boxes. Ready to open together
              the moment the evening begins.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredKits.map((kit) => (
              <ProductCard key={kit.id} product={kit} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => navigateTo('couple-kits')}
              className="inline-flex items-center gap-3 px-8 py-3.5 border border-[#1E1C1A] text-[#1E1C1A] hover:bg-[#1E1C1A] hover:text-[#FAF7F2] text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              View All Couple Kits <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE "BUILD YOUR OWN KIT" SHOWCASE SECTION */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="bg-[#FAF7F2] border border-[#DFD5C7] p-6 sm:p-10 lg:p-14 shadow-xs">
          <div className="max-w-2xl mb-10">
            <p className="text-xs uppercase tracking-[0.24em] text-[#5A1E2B] mb-2">
              03 — Bespoke Curation Studio
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl text-[#1E1C1A] mb-3">
              Your Evening. Your Way.
            </h2>
            <p className="text-sm sm:text-base text-[#6B645C] leading-relaxed">
              Choose the little things that make your time together special. Select your keepsake
              box, pair pieces for her and him, add a signature scent, and include a personal note.
            </p>
          </div>

          <InteractiveKitStudio />
        </div>
      </section>

      {/* 5. CURATED PRODUCT COLLECTIONS */}
      <section className="py-20 lg:py-28 bg-[#F3ECE1]/60 border-t border-[#DFD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#5A1E2B] mb-2">
                04 — Individual Essentials
              </p>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl text-[#1E1C1A]">
                Explore by Collection
              </h2>
            </div>
            <button
              onClick={() => navigateTo('shop-all')}
              className="text-xs uppercase tracking-[0.18em] text-[#5A1E2B] hover:text-[#1E1C1A] inline-flex items-center gap-2 cursor-pointer"
            >
              Browse Entire Catalog <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-[#DFD5C7] no-scrollbar">
            {COLLECTIONS_LIST.map((col) => {
              const active = activeCollectionTab === col;
              return (
                <button
                  key={col}
                  onClick={() => setActiveCollectionTab(col)}
                  className={`px-5 py-2.5 text-xs uppercase tracking-[0.15em] whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#5A1E2B] text-[#FAF7F2]'
                      : 'bg-[#FAF7F2] text-[#6B645C] hover:text-[#1E1C1A] border border-[#DFD5C7]'
                  }`}
                >
                  {col}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {collectionProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. BRAND STORY EDITORIAL SECTION */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/5] overflow-hidden bg-[#F3ECE1]">
              <img
                src={IMAGES.brandStory}
                alt="Warm sunlit linen sheets and morning coffee ritual"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.24em] text-[#5A1E2B]">
              05 — Our Philosophy
            </p>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl text-[#1E1C1A] leading-tight">
              Because Little Moments Matter.
            </h2>
            <p className="text-base text-[#6B645C] leading-relaxed font-light">
              We believe every couple deserves time to reconnect, relax and enjoy the little moments
              together. We bring thoughtfully selected essentials into one place, making it easier to
              create experiences that feel special.
            </p>
            <p className="text-base text-[#6B645C] leading-relaxed font-light">
              In the rush of careers, screens, and daily obligations, intimacy rarely happens by
              accident. Every fabric we drape, every candle we pour, and every box we tie is chosen
              to invite warmth, comfort, and unhurried presence back into your evening.
            </p>
            <div className="pt-4">
              <button
                onClick={() => navigateTo('about')}
                className="px-7 py-3.5 border border-[#1E1C1A] text-[#1E1C1A] hover:bg-[#1E1C1A] hover:text-[#FAF7F2] text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Read Our Story
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DISCREET DELIVERY & PRIVACY SECTION */}
      <section className="py-20 lg:py-24 bg-[#EAE0D2] border-y border-[#DFD5C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.24em] text-[#5A1E2B]">
                Thoughtful Fulfilment
              </p>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl text-[#1E1C1A]">
                Your Moments. Your Privacy.
              </h2>
              <p className="text-sm sm:text-base text-[#6B645C] leading-relaxed">
                From the moment you browse to the day your parcel arrives at your doorstep or
                building reception, every step is designed for quiet confidence and personal
                comfort.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="bg-[#FAF7F2] p-5 border border-[#DFD5C7]">
                  <Package className="w-5 h-5 text-[#5A1E2B] mb-3 stroke-[1.5]" />
                  <h3 className="font-serif-editorial text-xl text-[#1E1C1A] mb-1">
                    Discreet Outer Packaging
                  </h3>
                  <p className="text-xs text-[#6B645C] leading-relaxed">
                    All orders ship inside plain, unbranded corrugated outer cartons with neutral
                    sender labels.
                  </p>
                </div>

                <div className="bg-[#FAF7F2] p-5 border border-[#DFD5C7]">
                  <Eye className="w-5 h-5 text-[#5A1E2B] mb-3 stroke-[1.5]" />
                  <h3 className="font-serif-editorial text-xl text-[#1E1C1A] mb-1">
                    Privacy-Conscious Delivery
                  </h3>
                  <p className="text-xs text-[#6B645C] leading-relaxed">
                    Itemized contents are kept inside the sealed box—never printed on external
                    shipping labels.
                  </p>
                </div>

                <div className="bg-[#FAF7F2] p-5 border border-[#DFD5C7]">
                  <Lock className="w-5 h-5 text-[#5A1E2B] mb-3 stroke-[1.5]" />
                  <h3 className="font-serif-editorial text-xl text-[#1E1C1A] mb-1">
                    Secure Checkout
                  </h3>
                  <p className="text-xs text-[#6B645C] leading-relaxed">
                    Encrypted checkout flow with neutral billing descriptors on bank and card
                    statements.
                  </p>
                </div>

                <div className="bg-[#FAF7F2] p-5 border border-[#DFD5C7]">
                  <Gift className="w-5 h-5 text-[#5A1E2B] mb-3 stroke-[1.5]" />
                  <h3 className="font-serif-editorial text-xl text-[#1E1C1A] mb-1">
                    Carefully Packed Orders
                  </h3>
                  <p className="text-xs text-[#6B645C] leading-relaxed">
                    Inside the plain outer box, your keepsake gift arrives wrapped in ivory tissue
                    and satin ribbon.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden bg-[#FAF7F2] p-3 border border-[#DFD5C7]">
                <img
                  src={IMAGES.discreetBox}
                  alt="Elegant minimalist gift packaging"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. NEWSLETTER SECTION */}
      <section className="py-20 lg:py-24 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-[#5A1E2B] mb-3">Private Dispatch</p>
        <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl text-[#1E1C1A] mb-3">
          A Little Something Special.
        </h2>
        <p className="text-sm sm:text-base text-[#6B645C] mb-8 max-w-lg mx-auto leading-relaxed">
          Discover new collections, thoughtful ideas and special offers. Sent sparingly, always with
          care.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (newsletterEmail.trim()) {
              showToast('Welcome to Maison Soirée', 'You are subscribed to our private notes.');
              setNewsletterEmail('');
            }
          }}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            required
            value={newsletterEmail}
            onChange={(e) => setNewsletterEmail(e.target.value)}
            placeholder="Enter your email address"
            className="flex-grow px-4 py-3.5 bg-white border border-[#DFD5C7] focus:border-[#5A1E2B] text-sm text-[#1E1C1A] focus:outline-none"
          />
          <button
            type="submit"
            className="px-7 py-3.5 bg-[#5A1E2B] hover:bg-[#461520] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
          >
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
}
