import { Link } from "react-router-dom";
import { MapPin, Phone, Instagram, MessageCircle } from "lucide-react";
import { PROPERTY, buildWhatsAppUrl } from "../data/propertyData";

export default function Footer() {
  return (
    <footer className="bg-[#183D2B] text-[#F6F3EA] pt-12 sm:pt-16 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10">
        {/* Top Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 sm:pb-12 border-b border-[#A8B89A]/20">
          <div>
            <p className="text-xs tracking-[0.24em] uppercase text-[#A8B89A]">
              {PROPERTY.location}
            </p>
            <h3 className="font-serif text-3xl md:text-4xl mt-1">
              {PROPERTY.name}
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#F6F3EA] text-[#183D2B] px-6 py-3 rounded-lg text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#D8C9AD] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Booking
            </a>
          </div>
        </div>

        {/* Middle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-12 border-b border-[#A8B89A]/20 text-sm">
          <p className="text-[#D8C9AD]/90 leading-relaxed">
            Ecofarmstay in Poondi, Kodaikanal — Tent Stay, Mudhouse &amp;
            Stonehouse surrounded by forest, terrace farming, and falls.
          </p>

          <div className="grid grid-cols-2 gap-2.5 text-[#F6F3EA]/85">
            {[
              { label: "Home", to: "/" },
              { label: "About", to: "/about" },
              { label: "Stay", to: "/stay" },
              { label: "Experiences", to: "/experiences" },
              { label: "Gallery", to: "/gallery" },
              { label: "Explore", to: "/explore" },
              { label: "Contact", to: "/contact" },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="hover:text-[#D8C9AD] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="space-y-3 text-[#D8C9AD]/90">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#A8B89A] shrink-0 mt-0.5" />
              <span>{PROPERTY.shortAddress}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#A8B89A] shrink-0" />
              <a href={`tel:${PROPERTY.displayPhone.replace(/\s+/g, "")}`}>
                {PROPERTY.displayPhone}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Instagram className="w-4 h-4 text-[#A8B89A] shrink-0" />
              <a
                href={PROPERTY.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {PROPERTY.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A8B89A] text-center sm:text-left">
          <p>© {new Date().getFullYear()} {PROPERTY.name}. Poondi, Kodaikanal.</p>
          <p>Direct WhatsApp booking · {PROPERTY.displayPhone}</p>
        </div>
      </div>
    </footer>
  );
}

