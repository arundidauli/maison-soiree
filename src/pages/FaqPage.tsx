import { useStore } from '../context/StoreContext';
import { FAQS } from '../data/catalog';

export function FaqPage() {
  const { navigateTo } = useStore();

  return (
    <div className="pb-24">
      <div className="bg-[#F3ECE1] border-b border-[#DFD5C7] py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-[#5A1E2B] mb-2">
            Questions &amp; Clarity
          </p>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#1E1C1A]">
            Frequently Asked Questions
          </h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-14 space-y-6">
        {FAQS.map((item) => (
          <div key={item.q} className="bg-white border border-[#DFD5C7] p-6">
            <h3 className="font-serif-editorial text-2xl text-[#1E1C1A] mb-2">{item.q}</h3>
            <p className="text-sm text-[#6B645C] leading-relaxed">{item.a}</p>
          </div>
        ))}
        <div className="pt-6 text-center">
          <button
            onClick={() => navigateTo('contact')}
            className="px-7 py-3.5 border border-[#1E1C1A] hover:bg-[#1E1C1A] hover:text-[#FAF7F2] text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
          >
            Still Have a Question? Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}
