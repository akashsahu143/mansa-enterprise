import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../data/company';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-30 flex flex-col items-end gap-2">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          title="Back to top"
          className="w-10 h-10 rounded-full bg-white/95 text-[#092D62] border border-slate-200 shadow-md hover:bg-[#F4F6F9] flex items-center justify-center transition-colors"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
      <a
        href={COMPANY.phoneHref}
        aria-label={`Call Mansa Enterprises at ${COMPANY.phoneDisplay}`}
        title={`Call ${COMPANY.phoneDisplay}`}
        className="sm:hidden w-11 h-11 rounded-full bg-[#092D62] text-white shadow-lg hover:bg-[#164E91] flex items-center justify-center transition-colors"
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
      </a>
      <a
        href={COMPANY.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp Mansa Enterprises at ${COMPANY.phoneDisplay}`}
        title={`WhatsApp ${COMPANY.phoneDisplay}`}
        className="w-11 h-11 rounded-full bg-[#168B58] text-white shadow-lg hover:bg-[#127348] flex items-center justify-center transition-colors"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
}
