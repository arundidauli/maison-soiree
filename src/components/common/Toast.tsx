import { CheckCircle2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function Toast() {
  const { toast, dismissToast } = useStore();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 bg-[#1E1C1A] text-[#FAF7F2] pl-5 pr-4 py-4 shadow-2xl border border-[#C89B96]/30 flex items-center gap-3.5 max-w-sm animate-fade-in"
    >
      <CheckCircle2 className="w-5 h-5 text-[#C89B96] flex-shrink-0" />
      <div className="min-w-0 flex-grow">
        <p className="text-xs uppercase tracking-[0.14em] font-medium">{toast.message}</p>
        {toast.subtext && (
          <p className="text-xs text-[#FAF7F2]/75 mt-0.5 line-clamp-1">{toast.subtext}</p>
        )}
      </div>
      <button
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="p-1 text-[#FAF7F2]/60 hover:text-[#FAF7F2] transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
