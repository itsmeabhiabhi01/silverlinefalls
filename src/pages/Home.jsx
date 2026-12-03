import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  MapPin,
  ArrowRight,
  ChevronDown,
  Users,
  Maximize,
  MessageCircle,
  Check,
  Maximize2,
} from "lucide-react";
import {
  PROPERTY,
  ACCOMMODATIONS,
  EXPERIENCES,
  GALLERY_ITEMS,
  ATTRACTIONS,
  STAY_STANDARDS,
  buildWhatsAppUrl,
} from "../data/propertyData";
import BookingSection from "../components/BookingSection";
import GalleryModal from "../components/GalleryModal";

const GALLERY_CATS = ["All", "Stays", "Falls", "Terraces", "Trails"];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);

  // Interactive Accommodation Tabs
  const [selectedRoomIdx, setSelectedRoomIdx] = useState(0);
  const activeRoom = ACCOMMODATIONS[selectedRoomIdx];

  // Interactive Experience Selector
  const [selectedExpIdx, setSelectedExpIdx] = useState(0);
  const activeExp = EXPERIENCES[selectedExpIdx];

  // Gallery Filter & Lightbox
  const [galleryCat, setGalleryCat] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filteredGallery =
    galleryCat === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === galleryCat);

  return (
    <div>
      {/* 1. CENTERED MONUMENTAL HERO */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 pb-24 md:pb-10 overflow-hidden"
      >
        <motion.div style={{ scale: bgScale }} className="absolute inset-0">
          <img
            src="/images/poondi-13.jpg"
            alt="Misty terrace farming and forest hills in Poondi, Kodaikanal"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#183D2B]/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#183D2B]/90 via-transparent to-[#183D2B]/40" />
        </motion.div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-5 md:px-10 my-auto text-center text-[#F6F3EA] space-y-5 sm:space-y-6 py-8 sm:py-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 border border-[#D8C9AD]/45 bg-[#183D2B]/45 backdrop-blur-md px-3.5 sm:px-4 py-1.5 rounded-lg text-[10px] sm:text-xs tracking-[0.16em] sm:tracking-[0.22em] uppercase text-[#D8C9AD]"
          >
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>Ecofarmstay · {PROPERTY.location}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[82px] font-medium leading-[1.06] sm:leading-[1.04] tracking-tight"
          >
            Book Your Ecofarmstay.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm sm:text-base md:text-xl text-[#D8C9AD] max-w-2xl mx-auto font-light leading-relaxed"
          >
            Surrounded by forest, terrace farming, and falls in Poondi,
            Kodaikanal. Tent Stay · Mudhouse · Stonehouse.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2 max-w-md sm:max-w-none mx-auto"
          >
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#F6F3EA] text-[#183D2B] px-6 sm:px-7 py-3.5 sm:py-4 rounded-lg text-xs md:text-sm font-semibold tracking-[0.14em] uppercase hover:bg-[#D8C9AD] transition-colors shadow-xl"
            >
              <MessageCircle className="w-4 h-4" />
              Book Now on WhatsApp
            </a>
            <Link
              to="/stay"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#F6F3EA]/50 text-[#F6F3EA] px-6 sm:px-7 py-3.5 sm:py-4 rounded-lg text-xs md:text-sm font-medium tracking-[0.14em] uppercase hover:bg-white/10 transition-colors"
            >
              Explore Stays
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 md:px-10">
          <a
            href="#about"
            className="hidden md:flex items-center justify-center gap-2 text-[11px] tracking-[0.24em] uppercase text-[#D8C9AD] mt-5 hover:text-white transition-colors"
          >
            <span>Scroll</span>
            <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </section>

      {/* 2. ABOUT OUR STAY — 50/50 ARCHITECTURAL SPLIT */}
      <section id="about" className="py-16 sm:py-20 md:py-32 bg-[#F6F3EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
              About Silverline Falls
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.08] text-[#183D2B]">
              Where Nature Becomes Your Home.
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#244B35]/90 leading-relaxed">
              Nestled in the lush hills of Poondi, Kodaikanal, Silverline Falls
              is an intimate ecofarmstay surrounded by forest, terrace farming,
              and cascading waterfalls — offering Tent Stays, Mudhouses, and
              Stonehouses.
            </p>

            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 border-t border-[#D8C9AD]">
              {[
                { num: "01", label: "Tent Stay" },
                { num: "02", label: "Mudhouse" },
                { num: "03", label: "Stonehouse" },
              ].map((m) => (
                <div key={m.num}>
                  <p className="font-mono text-xs text-[#244B35]">{m.num}</p>
                  <p className="font-serif text-base sm:text-lg text-[#183D2B] mt-0.5">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#183D2B] text-[#F6F3EA] px-6 py-3.5 rounded-lg text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#244B35] transition-colors"
              >
                Our Story <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl border border-[#D8C9AD]">
              <img
                src="/images/poondi-12.jpg"
                alt="Waterfalls and terrace farming around Silverline Falls Ecofarmstay"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. ACCOMMODATION — INTERACTIVE TABBED EXPLORER */}
      <section className="py-16 sm:py-20 md:py-32 bg-white border-y border-[#D8C9AD]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div className="space-y-2">
              <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
                Accommodation
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#183D2B]">
                Tent Stay, Mudhouse &amp; Stonehouse
              </h2>
            </div>

            {/* Room Selector Tabs */}
            <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2 w-full md:w-auto">
              {ACCOMMODATIONS.map((room, idx) => (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setSelectedRoomIdx(idx)}
                  className={`px-2.5 sm:px-4 py-2.5 rounded-lg text-[11px] sm:text-xs tracking-[0.08em] sm:tracking-[0.12em] uppercase font-semibold text-center transition-all cursor-pointer ${
                    selectedRoomIdx === idx
                      ? "bg-[#183D2B] text-[#F6F3EA] shadow-md"
                      : "bg-[#F6F3EA] text-[#183D2B] hover:bg-[#D8C9AD]/40"
                  }`}
                >
                  {room.name}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRoom.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center bg-[#F6F3EA] rounded-2xl p-4 sm:p-6 md:p-10 border border-[#D8C9AD]/70"
            >
              <div className="lg:col-span-7 overflow-hidden rounded-xl aspect-[16/10] shadow-lg">
                <img
                  src={activeRoom.image}
                  alt={activeRoom.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#244B35] font-semibold">
                    {activeRoom.category}
                  </p>
                  <h3 className="font-serif text-3xl md:text-4xl text-[#183D2B] mt-1">
                    {activeRoom.name}
                  </h3>
                </div>

                <p className="text-sm md:text-base text-[#244B35]/90 leading-relaxed">
                  {activeRoom.description}
                </p>

                <div className="flex flex-wrap gap-4 text-xs text-[#183D2B] py-3 border-y border-[#D8C9AD]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Users className="w-4 h-4 text-[#244B35]" />
                    {activeRoom.capacity}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Maximize className="w-4 h-4 text-[#244B35]" />
                    {activeRoom.area}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeRoom.amenities.map((am) => (
                    <div
                      key={am}
                      className="flex items-start gap-2 text-xs text-[#244B35]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#183D2B] shrink-0 mt-0.5" />
                      <span>{am}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppUrl({
                      accommodation: activeRoom.name,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 bg-[#183D2B] text-[#F6F3EA] py-3.5 px-6 rounded-lg text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#244B35] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Book on WhatsApp
                  </a>
                  <Link
                    to="/stay"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3.5 rounded-lg border border-[#183D2B]/30 text-xs font-semibold tracking-[0.14em] uppercase text-[#183D2B] hover:bg-white transition-colors"
                  >
                    All Suites
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. EXPERIENCE NATURE — INTERACTIVE SPLIT SHOWCASE */}
      <section className="py-16 sm:py-20 md:py-32 bg-[#183D2B] text-[#F6F3EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10">
          <div className="max-w-2xl space-y-3 mb-8 sm:mb-14">
            <p className="text-xs tracking-[0.26em] uppercase text-[#A8B89A] font-semibold">
              Experience Nature
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium">
              Life Along the Silverline Ridge
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Left Interactive List */}
            <div className="lg:col-span-5 space-y-2 order-2 lg:order-1">
              {EXPERIENCES.map((exp, idx) => (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setSelectedExpIdx(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all cursor-pointer ${
                    selectedExpIdx === idx
                      ? "bg-[#244B35] border-[#A8B89A]/50 text-white"
                      : "bg-transparent border-[#A8B89A]/15 text-[#D8C9AD]/80 hover:bg-[#244B35]/40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-lg sm:text-xl md:text-2xl">
                      {exp.title}
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        selectedExpIdx === idx ? "translate-x-1 text-[#A8B89A]" : "opacity-40"
                      }`}
                    />
                  </div>
                  <p className="text-xs tracking-[0.16em] uppercase text-[#A8B89A] mt-1">
                    {exp.subtitle}
                  </p>
                </button>
              ))}
            </div>

            {/* Right Focal Visual */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExp.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl overflow-hidden bg-[#244B35] border border-[#A8B89A]/20"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={activeExp.image}
                      alt={activeExp.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 sm:p-7 md:p-8 space-y-2">
                    <p className="text-xs tracking-[0.2em] uppercase text-[#A8B89A]">
                      {activeExp.subtitle}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl text-white">
                      {activeExp.title}
                    </h3>
                    <p className="text-sm md:text-base text-[#D8C9AD]/90 leading-relaxed">
                      {activeExp.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 5. GALLERY — STRUCTURED BENTO GRID */}
      <section className="py-16 sm:py-20 md:py-32 bg-[#F6F3EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
            <div>
              <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
                Gallery
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#183D2B] mt-2">
                Frames of Poondi
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {GALLERY_CATS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryCat(cat)}
                  className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs tracking-[0.12em] uppercase font-medium transition-colors cursor-pointer ${
                    galleryCat === cat
                      ? "bg-[#183D2B] text-[#F6F3EA]"
                      : "bg-white text-[#183D2B] border border-[#D8C9AD]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredGallery.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setLightboxIdx(idx)}
                className={`group relative rounded-xl overflow-hidden cursor-pointer shadow-md ${
                  idx === 0 ? "sm:col-span-2 lg:col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                }`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#183D2B]/80 via-transparent to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex items-end justify-between p-4 sm:p-5 text-[#F6F3EA]">
                  <div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#D8C9AD]">
                      {item.category}
                    </p>
                    <p className="font-serif text-lg sm:text-xl">{item.title}</p>
                  </div>
                  <Maximize2 className="w-4 h-4 shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EXPLORE POONDI & KODAIKANAL */}
      <section className="py-16 sm:py-20 md:py-32 bg-white border-t border-[#D8C9AD]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10 space-y-8 sm:space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
                Explore Poondi &amp; Kodaikanal
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#183D2B] mt-2">
                Around the Valley
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {ATTRACTIONS.map((place) => (
              <div
                key={place.name}
                className="bg-[#F6F3EA] rounded-xl overflow-hidden border border-[#D8C9AD]/60"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={place.image}
                    alt={place.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <span className="text-[11px] tracking-[0.16em] uppercase text-[#244B35] font-semibold">
                    {place.time} away
                  </span>
                  <h3 className="font-serif text-xl text-[#183D2B]">
                    {place.name}
                  </h3>
                  <p className="text-xs text-[#244B35]/85 leading-relaxed">
                    {place.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GUEST EXPERIENCES & STANDARDS */}
      <section className="py-16 sm:py-20 bg-[#244B35] text-[#F6F3EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10">
          <div className="max-w-2xl space-y-2 mb-8 sm:mb-12">
            <p className="text-xs tracking-[0.24em] uppercase text-[#A8B89A] font-semibold">
              Guest Experiences
            </p>
            <h2 className="font-serif text-3xl md:text-4xl">
              Our Hospitality Standards
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {STAY_STANDARDS.map((item) => (
              <div
                key={item.code}
                className="p-6 sm:p-7 rounded-xl bg-[#183D2B]/70 border border-[#A8B89A]/20 space-y-3"
              >
                <span className="font-mono text-xs text-[#A8B89A]">
                  {item.code}
                </span>
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="text-sm text-[#D8C9AD]/85 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. 2-STEP BOOKING SECTION */}
      <BookingSection />

      <GalleryModal
        items={filteredGallery}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={setLightboxIdx}
      />
    </div>
  );
}

