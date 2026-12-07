import { InteractiveKitStudio } from '../components/kit/InteractiveKitStudio';

export function BuildKitPage() {
  return (
    <div className="pb-24">
      <div className="bg-[#F3ECE1] border-b border-[#DFD5C7] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-xs uppercase tracking-[0.24em] text-[#5A1E2B] mb-2">
            Bespoke Gifting Studio
          </p>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl text-[#1E1C1A] mb-4">
            Your Evening. Your Way.
          </h1>
          <p className="text-sm sm:text-base text-[#6B645C] max-w-2xl leading-relaxed">
            Compose a personalized gift box tailored to your partner’s tastes. Select 3 or more
            pieces inside your keepsake box to enjoy a 10% Custom Kit Privilege.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-12">
        <InteractiveKitStudio />
      </div>
    </div>
  );
}
