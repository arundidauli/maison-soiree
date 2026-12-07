import { LEGAL_DOCS } from '../data/catalog';

interface LegalPageProps {
  type: keyof typeof LEGAL_DOCS;
}

export function LegalPage({ type }: LegalPageProps) {
  const doc = LEGAL_DOCS[type] ?? LEGAL_DOCS.privacy;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
      <p className="text-xs uppercase tracking-[0.2em] text-[#5A1E2B] mb-2">{doc.updated}</p>
      <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#1E1C1A] mb-8">{doc.title}</h1>
      <div className="space-y-5 text-sm text-[#6B645C] leading-relaxed bg-white border border-[#DFD5C7] p-8">
        {doc.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>
    </div>
  );
}
