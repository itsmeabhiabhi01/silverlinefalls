import { MessageCircle, Phone, Instagram, ArrowUpRight } from "lucide-react";
import { ACCOMMODATIONS, PROPERTY, buildWhatsAppUrl } from "../data/propertyData";

export default function BookingSection() {
  return (
    <section id="booking" className="py-16 sm:py-20 md:py-32 bg-[#F6F3EA]">
      <div className="max-w-5xl mx-auto px-4 sm:px-5 md:px-10">
        <div className="bg-white rounded-2xl border border-[#D8C9AD] shadow-xl p-6 sm:p-8 md:p-14 text-center space-y-6 sm:space-y-8">
          <div className="max-w-2xl mx-auto space-y-3">
            <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
              Direct WhatsApp Booking
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#183D2B]">
              Book Your Ecofarmstay Now
            </h2>
            <p className="text-sm md:text-base text-[#244B35]/85 leading-relaxed">
              No forms, no waiting — message us directly on WhatsApp to book your{" "}
              <span className="font-semibold text-[#183D2B]">Tent Stay</span>,{" "}
              <span className="font-semibold text-[#183D2B]">Mudhouse</span>, or{" "}
              <span className="font-semibold text-[#183D2B]">Stonehouse</span>{" "}
              surrounded by forest, terrace farming, and falls in Poondi, Kodaikanal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {ACCOMMODATIONS.map((stay) => (
              <a
                key={stay.id}
                href={buildWhatsAppUrl({ accommodation: stay.name })}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F6F3EA] hover:bg-[#183D2B] text-[#183D2B] hover:text-[#F6F3EA] border border-[#D8C9AD] px-5 py-3 rounded-lg text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Book {stay.name}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#183D2B] text-[#F6F3EA] px-5 sm:px-9 py-4 rounded-lg text-xs font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase hover:bg-[#244B35] transition-colors shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp · {PROPERTY.displayPhone}
            </a>

            <a
              href={`tel:${PROPERTY.displayPhone.replace(/\s+/g, "")}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#D8C9AD] text-[#183D2B] px-7 py-4 rounded-lg text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#F6F3EA] transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call {PROPERTY.displayPhone}
            </a>
          </div>

          <div className="pt-4 border-t border-[#D8C9AD]/50 flex items-center justify-center gap-2 text-xs text-[#244B35]">
            <Instagram className="w-4 h-4" />
            <a
              href={PROPERTY.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium hover:text-[#183D2B] underline underline-offset-4"
            >
              {PROPERTY.instagramHandle}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
