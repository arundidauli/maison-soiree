import { Ruler, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const HER_SIZES = [
  { size: 'XS', bust: '30–32"', waist: '24–26"', hip: '34–36"' },
  { size: 'S', bust: '32–34"', waist: '26–28"', hip: '36–38"' },
  { size: 'M', bust: '34–36"', waist: '28–30"', hip: '38–40"' },
  { size: 'L', bust: '36–38"', waist: '30–32"', hip: '40–42"' },
  { size: 'XL', bust: '38–41"', waist: '32–35"', hip: '42–45"' },
];

const HIM_SIZES = [
  { size: 'S', chest: '36–38"', waist: '28–30"' },
  { size: 'M', chest: '38–40"', waist: '30–32"' },
  { size: 'L', chest: '40–42"', waist: '32–34"' },
  { size: 'XL', chest: '42–44"', waist: '34–36"' },
  { size: 'XXL', chest: '44–46"', waist: '36–38"' },
];

export function SizeGuideModal() {
  const { sizeGuideOpen, setSizeGuideOpen } = useStore();
  if (!sizeGuideOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
      className="fixed inset-0 z-50 bg-[#1E1C1A]/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setSizeGuideOpen(false)}
    >
      <div
        className="bg-[#FAF7F2] border border-[#DFD5C7] max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl animate-fade-in max-h-[88vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setSizeGuideOpen(false)}
          aria-label="Close size guide"
          className="absolute top-5 right-5 p-2 text-[#6B645C] hover:text-[#1E1C1A] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#5A1E2B] mb-2">
          <Ruler className="w-4 h-4" /> Atelier Measurements
        </div>
        <h2 id="size-guide-title" className="font-serif-editorial text-3xl text-[#1E1C1A] mb-2">
          Sleepwear &amp; Loungewear Fit Guide
        </h2>
        <p className="text-xs text-[#6B645C] mb-6 leading-relaxed">
          Our bias-cut satins and micro-modal silhouettes are tailored for an effortless, relaxed
          drape. If you fall between two sizes, choose the larger size for fluid comfort.
        </p>

        <div className="space-y-8">
          <div>
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#1E1C1A] font-medium mb-3">
              For Her (Inches)
            </h3>
            <div className="overflow-x-auto border border-[#DFD5C7] bg-white">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#F3ECE1] text-[#1E1C1A] uppercase tracking-[0.12em]">
                  <tr>
                    <th className="py-2.5 px-4">Size</th>
                    <th className="py-2.5 px-4">Bust</th>
                    <th className="py-2.5 px-4">Waist</th>
                    <th className="py-2.5 px-4">Hip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFD5C7] text-[#6B645C]">
                  {HER_SIZES.map((row) => (
                    <tr key={row.size}>
                      <td className="py-2.5 px-4 font-medium text-[#1E1C1A]">{row.size}</td>
                      <td className="py-2.5 px-4">{row.bust}</td>
                      <td className="py-2.5 px-4">{row.waist}</td>
                      <td className="py-2.5 px-4">{row.hip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#1E1C1A] font-medium mb-3">
              For Him (Inches)
            </h3>
            <div className="overflow-x-auto border border-[#DFD5C7] bg-white">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#F3ECE1] text-[#1E1C1A] uppercase tracking-[0.12em]">
                  <tr>
                    <th className="py-2.5 px-4">Size</th>
                    <th className="py-2.5 px-4">Chest</th>
                    <th className="py-2.5 px-4">Waist</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFD5C7] text-[#6B645C]">
                  {HIM_SIZES.map((row) => (
                    <tr key={row.size}>
                      <td className="py-2.5 px-4 font-medium text-[#1E1C1A]">{row.size}</td>
                      <td className="py-2.5 px-4">{row.chest}</td>
                      <td className="py-2.5 px-4">{row.waist}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
