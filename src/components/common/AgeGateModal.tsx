import { useStore } from '../../context/StoreContext';

export function AgeGateModal() {
  const { ageVerified, ageDeclined, setAgeDeclined, handleVerifyAge } = useStore();

  if (ageVerified) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      className="fixed inset-0 z-[100] bg-[#1E1C1A]/85 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div className="bg-[#FAF7F2] border border-[#DFD5C7] max-w-md w-full p-8 md:p-10 text-center shadow-2xl animate-fade-in relative">
        <div className="w-10 h-[1px] bg-[#5A1E2B] mx-auto mb-4" />
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#5A1E2B] font-medium mb-3">
          Maison Soirée • Private Lifestyle
        </p>
        <h2
          id="age-gate-title"
          className="font-serif-editorial text-3xl md:text-4xl font-normal text-[#1E1C1A] mb-4"
        >
          For Adults 18 &amp; Above
        </h2>

        {!ageDeclined ? (
          <>
            <p className="text-sm text-[#6B645C] leading-relaxed mb-8">
              Maison Soirée curates intimate lifestyle essentials, sleepwear, and romantic gifting
              experiences intended exclusively for consenting adults aged 18 years or older.
            </p>
            <div className="space-y-3">
              <button
                onClick={handleVerifyAge}
                className="w-full py-3.5 px-6 bg-[#5A1E2B] hover:bg-[#461520] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
              >
                I am 18 or older — Enter
              </button>
              <button
                onClick={() => setAgeDeclined(true)}
                className="w-full py-3 px-6 border border-[#DFD5C7] hover:border-[#1E1C1A] text-[#6B645C] hover:text-[#1E1C1A] text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Exit Website
              </button>
            </div>
            <p className="mt-6 text-[11px] text-[#6B645C]/80">
              By entering, you confirm you meet the legal age requirement in your jurisdiction and
              agree to our Privacy Policy.
            </p>
          </>
        ) : (
          <div className="py-4">
            <p className="text-sm text-[#6B645C] mb-6">
              Thank you for visiting. Access to Maison Soirée is restricted to individuals aged 18
              and above.
            </p>
            <button
              onClick={() => setAgeDeclined(false)}
              className="text-xs uppercase tracking-[0.18em] text-[#5A1E2B] underline underline-offset-4 cursor-pointer"
            >
              Return to verification
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
