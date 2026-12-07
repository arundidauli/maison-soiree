import { useStore } from '../context/StoreContext';
import { IMAGES } from '../data/assets';

export function AboutPage() {
  const { navigateTo } = useStore();

  return (
    <div className="pb-24">
      <div className="bg-[#F3ECE1] border-b border-[#DFD5C7] py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-[#5A1E2B] mb-3">Our Story</p>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl text-[#1E1C1A] mb-6">
            Curating Space for Closeness.
          </h1>
          <p className="text-base sm:text-lg text-[#6B645C] leading-relaxed font-light">
            Maison Soirée began with a quiet observation: modern couples spend hours planning
            vacations and dinners out, yet rarely have a thoughtful, tasteful place to turn when
            they simply want to stay in together.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <img
            src={IMAGES.brandStory}
            alt="Natural fabrics and warm lighting"
            className="w-full aspect-[4/5] object-cover bg-[#F3ECE1]"
          />
          <div className="space-y-5">
            <h2 className="font-serif-editorial text-3xl text-[#1E1C1A]">
              Designed Without Awkwardness
            </h2>
            <p className="text-sm text-[#6B645C] leading-relaxed">
              For years, shopping for intimate evenings meant choosing between loud, clinical
              websites or piecing together items from five different stores. We wanted to create a
              sanctuary that feels like a luxury perfumery and boutique linen atelier.
            </p>
            <p className="text-sm text-[#6B645C] leading-relaxed">
              Every satin slip, botanical massage candle, and artisanal chocolate box in our
              collection is selected for sensory refinement, skin comfort, and understated beauty.
            </p>
            <button
              onClick={() => navigateTo('couple-kits')}
              className="px-7 py-3.5 bg-[#5A1E2B] hover:bg-[#461520] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              Explore Our Kits
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
