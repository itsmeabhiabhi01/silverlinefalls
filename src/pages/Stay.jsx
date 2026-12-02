import { Users, Maximize, Check, MessageCircle } from "lucide-react";
import { ACCOMMODATIONS, buildWhatsAppUrl } from "../data/propertyData";
import BookingSection from "../components/BookingSection";

export default function Stay() {
  return (
    <div className="pt-28 md:pt-36">
      <section className="max-w-7xl mx-auto px-5 md:px-10 pb-16">
        <div className="max-w-3xl space-y-4 mb-14">
          <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
            Stay & Suites
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-medium text-[#183D2B]">
            Tent Stay, Mudhouse &amp; Stonehouse
          </h1>
          <p className="text-base text-[#244B35]/90 leading-relaxed">
            Book your Ecofarmstay surrounded by forest, terrace farming, and
            falls in Poondi, Kodaikanal. Direct booking via WhatsApp.
          </p>
        </div>

        <div className="space-y-10">
          {ACCOMMODATIONS.map((room) => (
            <article
              key={room.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white rounded-2xl p-6 md:p-9 border border-[#D8C9AD]/70 shadow-sm items-center"
            >
              <div className="lg:col-span-6 rounded-xl overflow-hidden aspect-[16/10]">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs tracking-[0.2em] uppercase text-[#244B35] font-semibold">
                  {room.category}
                </p>
                <h2 className="font-serif text-3xl md:text-4xl text-[#183D2B]">
                  {room.name}
                </h2>
                <p className="text-sm md:text-base text-[#244B35]/90 leading-relaxed">
                  {room.description}
                </p>
                <div className="flex flex-wrap gap-4 text-xs text-[#183D2B] py-2 border-y border-[#D8C9AD]/60">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Users className="w-4 h-4 text-[#244B35]" /> {room.capacity}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Maximize className="w-4 h-4 text-[#244B35]" /> {room.area}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {room.amenities.map((am) => (
                    <div
                      key={am}
                      className="flex items-center gap-1.5 text-xs text-[#244B35]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#183D2B]" />
                      <span>{am}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2">
                  <a
                    href={buildWhatsAppUrl({
                      accommodation: room.name,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#183D2B] text-[#F6F3EA] px-6 py-3.5 rounded-lg text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#244B35] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Book on WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <BookingSection />
    </div>
  );
}

