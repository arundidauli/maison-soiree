import { useEffect, useState } from 'react';

const ANNOUNCEMENTS = [
  'Thoughtfully curated for your special moments.',
  '100% discreet, unbranded outer packaging on every order across India.',
  'Complimentary express delivery above ₹4,999 • Use code SOIREE10 for 10% off.',
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5200);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#5A1E2B] text-[#FAF7F2] py-2.5 px-4 text-center border-b border-[#FAF7F2]/10">
      <p key={index} className="text-[11px] sm:text-xs tracking-[0.14em] font-light animate-fade-in">
        {ANNOUNCEMENTS[index]}
      </p>
    </div>
  );
}
