import { Check, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { CUSTOM_KIT_MIN_ITEMS, KIT_BUILDER_STEPS } from '../../data/catalog';
import type { KitSelectableItem } from '../../types/store';
import { calculateCustomKitPricing, formatINR } from '../../utils/format';

interface SelectableKitItemCardProps {
  item: KitSelectableItem;
  checked: boolean;
  onToggle: () => void;
}

function SelectableKitItemCard({ item, checked, onToggle }: SelectableKitItemCardProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={checked}
      className={`flex gap-3.5 p-3 border text-left transition-all cursor-pointer ${
        checked
          ? 'border-[#5A1E2B] bg-[#F3ECE1]/85 shadow-xs'
          : 'border-[#DFD5C7] bg-white hover:border-[#1E1C1A]/40'
      }`}
    >
      <img
        src={item.images[0]}
        alt={item.name}
        className="w-20 h-24 object-cover flex-shrink-0 bg-[#F3ECE1]"
      />
      <div className="flex-grow min-w-0">
        <div className="flex justify-between items-start gap-2">
          <p className="font-serif-editorial text-lg text-[#1E1C1A] leading-tight">{item.name}</p>
          <span
            className={`w-5 h-5 border flex items-center justify-center flex-shrink-0 transition-colors ${
              checked ? 'bg-[#5A1E2B] border-[#5A1E2B] text-white' : 'border-[#DFD5C7]'
            }`}
          >
            {checked && <Check className="w-3.5 h-3.5" />}
          </span>
        </div>
        <p className="text-xs text-[#6B645C] mt-1 line-clamp-2">{item.subtitle}</p>
        <p className="text-xs font-medium text-[#5A1E2B] mt-2">{formatINR(item.price)}</p>
      </div>
    </button>
  );
}

interface SizeSelectorProps {
  label: string;
  sizes: string[];
  value: string;
  onChange: (sz: string) => void;
}

function SizeSelector({ label, sizes, value, onChange }: SizeSelectorProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs text-[#6B645C] uppercase tracking-[0.12em]">{label}:</span>
      {sizes.map((sz) => (
        <button
          key={sz}
          type="button"
          onClick={() => onChange(sz)}
          className={`min-w-[2rem] h-8 px-2 text-xs border transition-colors cursor-pointer ${
            value === sz
              ? 'border-[#5A1E2B] bg-[#5A1E2B] text-[#FAF7F2]'
              : 'border-[#DFD5C7] bg-white text-[#1E1C1A] hover:border-[#1E1C1A]'
          }`}
        >
          {sz}
        </button>
      ))}
    </div>
  );
}

export function InteractiveKitStudio() {
  const { addToCart, showToast } = useStore();

  const [selectedBox, setSelectedBox] = useState(KIT_BUILDER_STEPS.boxes[0]);
  const [selectedHer, setSelectedHer] = useState<KitSelectableItem[]>([
    KIT_BUILDER_STEPS.forHer[0],
  ]);
  const [herSize, setHerSize] = useState('M');
  const [selectedHim, setSelectedHim] = useState<KitSelectableItem[]>(
    KIT_BUILDER_STEPS.forHim.slice(0, 1),
  );
  const [himSize, setHimSize] = useState('L');
  const [selectedFragrance, setSelectedFragrance] = useState<KitSelectableItem[]>([
    KIT_BUILDER_STEPS.fragrances[0],
  ]);
  const [selectedAccessories, setSelectedAccessories] = useState<KitSelectableItem[]>([
    KIT_BUILDER_STEPS.accessories[0],
  ]);
  const [selectedPackaging, setSelectedPackaging] = useState(KIT_BUILDER_STEPS.packaging[0]);
  const [giftNote, setGiftNote] = useState('');
  const [activeStep, setActiveStep] = useState(1);

  const toggleMultiItem = (
    list: KitSelectableItem[],
    setList: React.Dispatch<React.SetStateAction<KitSelectableItem[]>>,
    item: KitSelectableItem,
  ) => {
    const exists = list.some((i) => i.id === item.id);
    if (exists) {
      setList(list.filter((i) => i.id !== item.id));
    } else {
      setList([...list, item]);
    }
  };

  const allSelectedProducts = [
    ...selectedHer,
    ...selectedHim,
    ...selectedFragrance,
    ...selectedAccessories,
  ];

  const pricing = calculateCustomKitPricing(
    selectedBox.price,
    allSelectedProducts.map((p) => p.price),
    selectedPackaging.price,
  );

  const privilegeProgress = Math.min(
    100,
    Math.round((allSelectedProducts.length / CUSTOM_KIT_MIN_ITEMS) * 100),
  );

  const handleAddCustomKit = () => {
    if (allSelectedProducts.length === 0) {
      showToast('Please select at least one item for your box');
      return;
    }

    addToCart({
      id: 'custom-curated-kit',
      name: `Custom Evening Kit (${selectedBox.name})`,
      price: pricing.finalKitTotal,
      image: selectedBox.image,
      size: `Her: ${herSize} | Him: ${himSize}`,
      color: selectedPackaging.name,
      quantity: 1,
      isCustomKit: true,
      customSummary: {
        box: selectedBox.name,
        itemCount: allSelectedProducts.length,
        items: allSelectedProducts.map((i) => i.name),
        packaging: selectedPackaging.name,
        note: giftNote,
      },
    });
  };

  const steps = [
    { num: 1, label: '1. Keepsake Box', count: 1 },
    { num: 2, label: '2. For Her', count: selectedHer.length },
    { num: 3, label: '3. For Him', count: selectedHim.length },
    { num: 4, label: '4. Fragrances', count: selectedFragrance.length },
    { num: 5, label: '5. Accessories', count: selectedAccessories.length },
    { num: 6, label: '6. Packaging & Note', count: giftNote.trim() ? 1 : 0 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Left Configuration Area */}
      <div className="lg:col-span-8 space-y-8">
        {/* Step Progress Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#DFD5C7] no-scrollbar">
          {steps.map((s) => {
            const isActive = activeStep === s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => setActiveStep(s.num)}
                className={`px-4 py-2.5 text-xs uppercase tracking-[0.14em] whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#5A1E2B] text-[#FAF7F2]'
                    : 'bg-[#F3ECE1] text-[#6B645C] hover:text-[#1E1C1A]'
                }`}
              >
                <span>{s.label}</span>
                {s.count > 0 && s.num >= 2 && s.num <= 5 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-[#FAF7F2]/20 text-[#FAF7F2]' : 'bg-[#DFD5C7] text-[#1E1C1A]'
                    }`}
                  >
                    {s.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* STEP 1: Choose a Kit Box */}
        {activeStep === 1 && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="font-serif-editorial text-2xl text-[#1E1C1A]">
              Step 1: Choose Your Keepsake Box
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {KIT_BUILDER_STEPS.boxes.map((box) => {
                const isSelected = selectedBox.id === box.id;
                return (
                  <button
                    key={box.id}
                    type="button"
                    onClick={() => setSelectedBox(box)}
                    aria-pressed={isSelected}
                    className={`border p-3.5 text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'border-[#5A1E2B] bg-[#F3ECE1]/85 shadow-xs'
                        : 'border-[#DFD5C7] bg-white hover:border-[#1E1C1A]/40'
                    }`}
                  >
                    <div className="aspect-[4/3] mb-3 overflow-hidden bg-[#F3ECE1]">
                      <img src={box.image} alt={box.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-serif-editorial text-lg text-[#1E1C1A] leading-tight">
                        {box.name}
                      </p>
                      {isSelected && <Check className="w-4 h-4 text-[#5A1E2B] flex-shrink-0" />}
                    </div>
                    <p className="text-xs text-[#6B645C] mt-1">{box.desc}</p>
                    <p className="text-xs font-medium text-[#5A1E2B] mt-2">
                      {formatINR(box.price)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 2: Products For Her */}
        {activeStep === 2 && (
          <div className="space-y-5 animate-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-serif-editorial text-2xl text-[#1E1C1A]">
                Step 2: Select Pieces For Her
              </h3>
              <SizeSelector
                label="Her Size"
                sizes={['XS', 'S', 'M', 'L', 'XL']}
                value={herSize}
                onChange={setHerSize}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {KIT_BUILDER_STEPS.forHer.map((item) => (
                <SelectableKitItemCard
                  key={item.id}
                  item={item}
                  checked={selectedHer.some((i) => i.id === item.id)}
                  onToggle={() => toggleMultiItem(selectedHer, setSelectedHer, item)}
                />
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: Products For Him */}
        {activeStep === 3 && (
          <div className="space-y-5 animate-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-serif-editorial text-2xl text-[#1E1C1A]">
                Step 3: Select Pieces For Him
              </h3>
              <SizeSelector
                label="His Size"
                sizes={['S', 'M', 'L', 'XL', 'XXL']}
                value={himSize}
                onChange={setHimSize}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {KIT_BUILDER_STEPS.forHim.map((item) => (
                <SelectableKitItemCard
                  key={item.id}
                  item={item}
                  checked={selectedHim.some((i) => i.id === item.id)}
                  onToggle={() => toggleMultiItem(selectedHim, setSelectedHim, item)}
                />
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: Add Fragrances & Candles */}
        {activeStep === 4 && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="font-serif-editorial text-2xl text-[#1E1C1A]">
              Step 4: Add Fragrances &amp; Ambience
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {KIT_BUILDER_STEPS.fragrances.map((item) => (
                <SelectableKitItemCard
                  key={item.id}
                  item={item}
                  checked={selectedFragrance.some((i) => i.id === item.id)}
                  onToggle={() => toggleMultiItem(selectedFragrance, setSelectedFragrance, item)}
                />
              ))}
            </div>
          </div>
        )}

        {/* STEP 5: Add Accessories & Treats */}
        {activeStep === 5 && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="font-serif-editorial text-2xl text-[#1E1C1A]">
              Step 5: Add Accessories &amp; Gourmet Treats
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {KIT_BUILDER_STEPS.accessories.map((item) => (
                <SelectableKitItemCard
                  key={item.id}
                  item={item}
                  checked={selectedAccessories.some((i) => i.id === item.id)}
                  onToggle={() =>
                    toggleMultiItem(selectedAccessories, setSelectedAccessories, item)
                  }
                />
              ))}
            </div>
          </div>
        )}

        {/* STEP 6: Gift Packaging & Personal Message */}
        {activeStep === 6 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h3 className="font-serif-editorial text-2xl text-[#1E1C1A] mb-3">
                Step 6: Gift Finishing &amp; Personal Note
              </h3>
              <div className="space-y-3">
                {KIT_BUILDER_STEPS.packaging.map((pack) => {
                  const isSelected = selectedPackaging.id === pack.id;
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      onClick={() => setSelectedPackaging(pack)}
                      className={`w-full p-4 border flex items-center justify-between gap-4 text-left cursor-pointer transition-colors ${
                        isSelected
                          ? 'border-[#5A1E2B] bg-[#F3ECE1]/85'
                          : 'border-[#DFD5C7] bg-white hover:border-[#1E1C1A]/40'
                      }`}
                    >
                      <div>
                        <p className="font-serif-editorial text-lg text-[#1E1C1A]">{pack.name}</p>
                        <p className="text-xs text-[#6B645C]">{pack.desc}</p>
                      </div>
                      <span className="text-xs font-medium text-[#5A1E2B] flex-shrink-0">
                        {pack.price === 0 ? 'Complimentary' : formatINR(pack.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#6B645C] mb-2">
                Personal Printed Card Message (Optional)
              </label>
              <textarea
                rows={3}
                maxLength={220}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Write a warm note to be printed on ivory cotton stationery inside your box..."
                className="w-full p-3.5 bg-white border border-[#DFD5C7] focus:border-[#5A1E2B] text-sm text-[#1E1C1A] focus:outline-none"
              />
              <p className="text-[11px] text-[#6B645C] mt-1 text-right">
                {giftNote.length}/220 characters
              </p>
            </div>
          </div>
        )}

        {/* Step Navigation Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-[#DFD5C7]">
          <button
            type="button"
            onClick={() => setActiveStep((prev) => Math.max(1, prev - 1))}
            disabled={activeStep === 1}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#6B645C] hover:text-[#1E1C1A] disabled:opacity-35 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Previous Step
          </button>

          {activeStep < 6 && (
            <button
              type="button"
              onClick={() => setActiveStep((prev) => Math.min(6, prev + 1))}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F3ECE1] hover:bg-[#EAE0D2] text-[#1E1C1A] text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer"
            >
              Next Step <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Right Live Order Summary Panel */}
      <div className="lg:col-span-4 bg-[#F3ECE1] border border-[#DFD5C7] p-6 lg:sticky lg:top-28 space-y-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A1E2B] mb-1">
            Your Curated Box
          </p>
          <h3 className="font-serif-editorial text-2xl text-[#1E1C1A] pb-3 border-b border-[#DFD5C7]">
            Live Kit Summary
          </h3>
        </div>

        {/* Visual Box Preview Thumbnails */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <img
            src={selectedBox.image}
            alt={selectedBox.name}
            title={selectedBox.name}
            className="w-11 h-12 object-cover border border-[#5A1E2B] flex-shrink-0"
          />
          {allSelectedProducts.map((item) => (
            <img
              key={item.id}
              src={item.images[0]}
              alt={item.name}
              title={item.name}
              className="w-11 h-12 object-cover border border-[#DFD5C7] flex-shrink-0"
            />
          ))}
        </div>

        {/* Bundle Privilege Progress */}
        <div className="bg-[#FAF7F2] border border-[#DFD5C7] p-3 space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            {pricing.qualifiesForBundlePrivilege ? (
              <span className="text-[#5A1E2B] font-medium flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> 10% Custom Kit Privilege Unlocked
              </span>
            ) : (
              <span className="text-[#6B645C]">
                Add {pricing.remainingForPrivilege} more piece(s) for 10% off
              </span>
            )}
            <span className="text-[#6B645C]">{privilegeProgress}%</span>
          </div>
          <div className="w-full h-1 bg-[#EAE0D2]">
            <div
              className="h-full bg-[#5A1E2B] transition-all duration-300"
              style={{ width: `${privilegeProgress}%` }}
            />
          </div>
        </div>

        {/* Line Items */}
        <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1 text-xs">
          <div className="flex justify-between items-start gap-2">
            <span className="text-[#1E1C1A] font-medium">• {selectedBox.name}</span>
            <span className="text-[#6B645C] flex-shrink-0">{formatINR(selectedBox.price)}</span>
          </div>

          {allSelectedProducts.map((item) => (
            <div key={item.id} className="flex justify-between items-start gap-2">
              <span className="text-[#1E1C1A]">• {item.name}</span>
              <span className="text-[#6B645C] flex-shrink-0">{formatINR(item.price)}</span>
            </div>
          ))}

          <div className="flex justify-between items-start gap-2">
            <span className="text-[#6B645C]">• {selectedPackaging.name}</span>
            <span className="text-[#6B645C] flex-shrink-0">
              {selectedPackaging.price === 0 ? 'Free' : formatINR(selectedPackaging.price)}
            </span>
          </div>

          {giftNote && (
            <div className="p-2.5 bg-[#FAF7F2] border border-[#DFD5C7] italic text-[#6B645C] mt-2">
              “{giftNote}”
            </div>
          )}
        </div>

        {/* Pricing Breakdown */}
        <div className="pt-4 border-t border-[#DFD5C7] space-y-2 text-xs">
          <div className="flex justify-between text-[#6B645C]">
            <span>Selected Items ({allSelectedProducts.length})</span>
            <span>{formatINR(pricing.itemsSubtotal)}</span>
          </div>

          {pricing.qualifiesForBundlePrivilege && (
            <div className="flex justify-between text-[#5A1E2B] font-medium">
              <span>Custom Kit Privilege (10% Off)</span>
              <span>-{formatINR(pricing.bundleDiscount)}</span>
            </div>
          )}

          <div className="flex justify-between items-baseline pt-3 border-t border-[#DFD5C7]">
            <span className="text-xs uppercase tracking-[0.16em] text-[#1E1C1A] font-medium">
              Total Kit Price
            </span>
            <span className="font-serif-editorial text-2xl text-[#1E1C1A]">
              {formatINR(pricing.finalKitTotal)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddCustomKit}
          className="w-full py-4 px-6 bg-[#5A1E2B] hover:bg-[#461520] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
        >
          Add Custom Kit to Bag
        </button>
      </div>
    </div>
  );
}
