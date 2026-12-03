import { ATTRACTIONS } from "../data/propertyData";
import BookingSection from "../components/BookingSection";

export default function Explore() {
  return (
    <div className="pt-24 sm:pt-28 md:pt-36">
      <section className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10 pb-12 sm:pb-16">
        <div className="max-w-3xl space-y-4 mb-10 sm:mb-12">
          <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
            Explore Kodaikanal
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium text-[#183D2B]">
            Poondi & Surrounding Trails
          </h1>
          <p className="text-sm sm:text-base text-[#244B35]/90 leading-relaxed">
            Discover quiet lakes, high-altitude meadows, and classic Kodaikanal
            viewpoints within a short drive of Silverline Falls.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-14">
          {ATTRACTIONS.map((place) => (
            <div
              key={place.name}
              className="bg-white rounded-xl overflow-hidden border border-[#D8C9AD]/70 shadow-sm"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-2">
                <span className="text-xs tracking-[0.16em] uppercase text-[#244B35] font-semibold">
                  {place.time} away
                </span>
                <h2 className="font-serif text-2xl text-[#183D2B]">
                  {place.name}
                </h2>
                <p className="text-sm text-[#244B35]/85">{place.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <BookingSection />
    </div>
  );
}

