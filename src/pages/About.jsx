import { MessageCircle } from "lucide-react";
import { STAY_STANDARDS, buildWhatsAppUrl } from "../data/propertyData";
import BookingSection from "../components/BookingSection";

export default function About() {
  return (
    <div className="pt-24 sm:pt-28 md:pt-36">
      <section className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
              About Silverline Falls
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium text-[#183D2B]">
              Where Nature Becomes Your Home.
            </h1>
            <p className="text-sm sm:text-base text-[#244B35]/90 leading-relaxed">
              Silverline Falls is an ecofarmstay in Poondi, Kodaikanal,
              surrounded by forest, terrace farming, and waterfalls — offering
              Tent Stays, Mudhouses, and Stonehouses with direct WhatsApp
              booking.
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#183D2B] text-[#F6F3EA] px-6 py-3.5 rounded-lg text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#244B35] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Message the Host
            </a>
          </div>
          <div className="lg:col-span-6 rounded-2xl overflow-hidden aspect-[4/3] shadow-xl">
            <img
              src="/images/poondi-15.jpg"
              alt="Silverline Falls Ecofarmstay in Poondi, Kodaikanal"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {STAY_STANDARDS.map((s) => (
            <div
              key={s.code}
              className="bg-white p-7 rounded-xl border border-[#D8C9AD]/70 space-y-2"
            >
              <span className="font-mono text-xs text-[#244B35]">{s.code}</span>
              <h2 className="font-serif text-2xl text-[#183D2B]">{s.title}</h2>
              <p className="text-sm text-[#244B35]/85 leading-relaxed">
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <BookingSection />
    </div>
  );
}

