import { X } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../../context/StoreContext';

export function AccountModal() {
  const { accountModalOpen, setAccountModalOpen, showToast } = useStore();
  const [email, setEmail] = useState('');

  if (!accountModalOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      className="fixed inset-0 z-50 bg-[#1E1C1A]/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setAccountModalOpen(false)}
    >
      <div
        className="bg-[#FAF7F2] border border-[#DFD5C7] max-w-md w-full p-8 relative shadow-xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setAccountModalOpen(false)}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-2 text-[#6B645C] hover:text-[#1E1C1A] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#5A1E2B] mb-2">
          Private Client Access
        </p>
        <h3 id="account-modal-title" className="font-serif-editorial text-3xl text-[#1E1C1A] mb-3">
          Welcome Back
        </h3>
        <p className="text-sm text-[#6B645C] mb-6 leading-relaxed">
          Sign in with your email to view saved kits, manage recurring date-night reminders, and
          track discreet deliveries.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setAccountModalOpen(false);
            setEmail('');
            showToast('Private sign-in link sent to your email');
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs uppercase tracking-[0.15em] text-[#6B645C] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 bg-white border border-[#DFD5C7] focus:border-[#5A1E2B] text-sm focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3.5 bg-[#5A1E2B] hover:bg-[#461520] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
          >
            Send One-Time Access Link
          </button>
        </form>
        <p className="mt-4 text-[11px] text-[#6B645C] text-center">
          We never send promotional SMS or share your contact details.
        </p>
      </div>
    </div>
  );
}
