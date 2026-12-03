import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { GALLERY_ITEMS } from "../data/propertyData";
import GalleryModal from "../components/GalleryModal";

const CATS = ["All", "Stays", "Falls", "Terraces", "Trails"];

export default function Gallery() {
  const [cat, setCat] = useState("All");
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered =
    cat === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === cat);

  return (
    <div className="pt-24 sm:pt-28 md:pt-36 pb-16 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#244B35] font-semibold">
              Gallery
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-medium text-[#183D2B] mt-2">
              Silverline Falls in Focus
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-4 py-2 rounded-lg text-xs tracking-[0.12em] uppercase font-medium cursor-pointer ${
                  cat === c
                    ? "bg-[#183D2B] text-[#F6F3EA]"
                    : "bg-white text-[#183D2B] border border-[#D8C9AD]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIdx(idx)}
              className="group relative rounded-xl overflow-hidden aspect-[4/3] cursor-pointer shadow-md"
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

      <GalleryModal
        items={filtered}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={setLightboxIdx}
      />
    </div>
  );
}

