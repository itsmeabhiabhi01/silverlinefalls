import { MapPin, Phone, MessageCircle, Instagram } from "lucide-react";
import { PROPERTY, buildWhatsAppUrl } from "../data/propertyData";
import BookingSection from "../components/BookingSection";

export default function Contact() {
  return (
    <div className="pt-24 sm:pt-28 md:pt-36">
      <section className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10 pb-8">
        <div className="max-w-3xl space-y-4 mb-10 sm:mb-12">
          <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
            Contact
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium text-[#183D2B]">
            Connect With Silverline Falls
          </h1>
          <p className="text-sm sm:text-base text-[#244B35]/90 leading-relaxed">
            Message us directly on WhatsApp to book your Tent Stay, Mudhouse,
            or Stonehouse, or get directions to Poondi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-7 rounded-xl border border-[#D8C9AD]/70 space-y-2.5">
            <MapPin className="w-5 h-5 text-[#244B35]" />
            <h2 className="font-serif text-2xl text-[#183D2B]">Location</h2>
            <p className="text-sm text-[#244B35]/85">{PROPERTY.shortAddress}</p>
          </div>

          <div className="bg-white p-7 rounded-xl border border-[#D8C9AD]/70 space-y-2.5">
            <Phone className="w-5 h-5 text-[#244B35]" />
            <h2 className="font-serif text-2xl text-[#183D2B]">WhatsApp & Phone</h2>
            <p className="text-sm text-[#244B35]/85">{PROPERTY.displayPhone}</p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#183D2B] underline"
            >
              <MessageCircle className="w-3.5 h-3.5" /> Message on WhatsApp
            </a>
          </div>

          <div className="bg-white p-7 rounded-xl border border-[#D8C9AD]/70 space-y-2.5">
            <Instagram className="w-5 h-5 text-[#244B35]" />
            <h2 className="font-serif text-2xl text-[#183D2B]">Instagram</h2>
            <p className="text-sm text-[#244B35]/85">
              Seasonal mist updates & Poondi stories
            </p>
            <a
              href={PROPERTY.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs font-semibold uppercase tracking-wider text-[#183D2B] underline"
            >
              {PROPERTY.instagramHandle}
            </a>
          </div>
        </div>
      </section>

      <BookingSection />
    </div>
  );
}

