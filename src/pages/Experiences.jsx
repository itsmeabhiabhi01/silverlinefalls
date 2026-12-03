import { MessageCircle } from "lucide-react";
import { EXPERIENCES, buildWhatsAppUrl } from "../data/propertyData";
import BookingSection from "../components/BookingSection";

export default function Experiences() {
  return (
    <div className="pt-24 sm:pt-28 md:pt-36">
      <section className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10 pb-12 sm:pb-16">
        <div className="max-w-3xl space-y-4 mb-10 sm:mb-14">
          <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
            Experiences
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium text-[#183D2B]">
            Misty Mornings & Ridge Trails
          </h1>
          <p className="text-sm sm:text-base text-[#244B35]/90 leading-relaxed">
            Discover slow nature walks, sunrise tea on the veranda, and serene
            family moments across Poondi&apos;s green hills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="bg-white rounded-xl overflow-hidden border border-[#D8C9AD]/70 shadow-sm"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 space-y-2">
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#244B35] font-semibold">
                  {exp.subtitle}
                </p>
                <h2 className="font-serif text-2xl text-[#183D2B]">
                  {exp.title}
                </h2>
                <p className="text-sm text-[#244B35]/85 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 text-center">
          <a
            href={buildWhatsAppUrl({
              customText:
                "Hello! I would like to enquire about guided walks and experiences at Silverline Falls, Poondi.",
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#183D2B] text-[#F6F3EA] px-7 py-4 rounded-lg text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#244B35] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Plan Experiences via WhatsApp
          </a>
        </div>
      </section>

      <BookingSection />
    </div>
  );
}

