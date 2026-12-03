import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../data/propertyData";

export default function WhatsAppFloating() {
  const url = buildWhatsAppUrl();

  return (
    <>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Booking Enquiry"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 bg-[#244B35] text-[#F6F3EA] px-5 py-3.5 rounded-lg shadow-2xl border border-[#A8B89A]/35 hover:bg-[#183D2B] transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-[#D8C9AD]" />
        <span className="text-xs font-semibold tracking-[0.14em] uppercase">
          WhatsApp Host
        </span>
      </a>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#183D2B]/95 backdrop-blur-md border-t border-[#A8B89A]/25 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2.5 bg-[#F6F3EA] text-[#183D2B] py-3.5 rounded-lg text-xs font-semibold tracking-[0.14em] uppercase"
        >
          <MessageCircle className="w-4 h-4" />
          Book via WhatsApp
        </a>
      </div>
    </>
  );
}

