import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useStore } from '../context/StoreContext';

export function ContactPage() {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    showToast('Message received', 'Our concierge will reply within 4 business hours.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="pb-24">
      <div className="bg-[#F3ECE1] border-b border-[#DFD5C7] py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-[#5A1E2B] mb-2">
            Client Concierge
          </p>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#1E1C1A]">
            We Are Here to Help
          </h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-6">
          <h2 className="font-serif-editorial text-3xl text-[#1E1C1A]">
            Private Gifting Assistance
          </h2>
          <p className="text-sm text-[#6B645C] leading-relaxed">
            Need help choosing a size, customizing an anniversary trunk, or scheduling a specific
            delivery window? Reach out privately.
          </p>
          <div className="space-y-4 text-sm text-[#1E1C1A]">
            <p className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#5A1E2B]" /> concierge@maisonsoiree.in
            </p>
            <p className="flex items-center gap-3">
              <MessageCircle className="w-4 h-4 text-[#5A1E2B]" /> WhatsApp: +91 98204 51190
            </p>
            <p className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#5A1E2B]" /> Kala Ghoda, Fort, Mumbai 400001
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="md:col-span-7 bg-white border border-[#DFD5C7] p-6 sm:p-8 space-y-4"
        >
          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-[#6B645C] mb-1.5">
              Your Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-3 border border-[#DFD5C7] text-sm focus:outline-none focus:border-[#5A1E2B]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-[#6B645C] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-3 border border-[#DFD5C7] text-sm focus:outline-none focus:border-[#5A1E2B]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-[#6B645C] mb-1.5">
              How Can We Assist?
            </label>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3.5 py-3 border border-[#DFD5C7] text-sm focus:outline-none focus:border-[#5A1E2B]"
            />
          </div>
          <button
            type="submit"
            className="px-8 py-3.5 bg-[#5A1E2B] hover:bg-[#461520] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
          >
            Send Note
          </button>
        </form>
      </div>
    </div>
  );
}
