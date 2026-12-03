import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function GalleryModal({ items, activeIndex, onClose, onSelect }) {
  if (activeIndex === null || activeIndex < 0 || !items[activeIndex]) return null;
  const current = items[activeIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-[#183D2B]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <button
          type="button"
          aria-label="Previous"
          onClick={(e) => {
            e.stopPropagation();
            onSelect((activeIndex - 1 + items.length) % items.length);
          }}
          className="hidden sm:flex absolute left-6 p-3 rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={(e) => e.stopPropagation()}
          className="max-w-5xl w-full flex flex-col items-center"
        >
          <img
            src={current.src}
            alt={current.title}
            className="max-h-[65vh] sm:max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
          />
          <div className="mt-4 text-center text-[#F6F3EA]">
            <p className="text-xs tracking-[0.22em] uppercase text-[#A8B89A]">
              {current.category}
            </p>
            <h3 className="font-serif text-xl sm:text-2xl mt-1">{current.title}</h3>
          </div>
          <div className="mt-4 flex sm:hidden items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous"
              onClick={(e) => {
                e.stopPropagation();
                onSelect((activeIndex - 1 + items.length) % items.length);
              }}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center px-4 py-2.5 rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono text-[#A8B89A]">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              aria-label="Next"
              onClick={(e) => {
                e.stopPropagation();
                onSelect((activeIndex + 1) % items.length);
              }}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center px-4 py-2.5 rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        <button
          type="button"
          aria-label="Next"
          onClick={(e) => {
            e.stopPropagation();
            onSelect((activeIndex + 1) % items.length);
          }}
          className="hidden sm:flex absolute right-6 p-3 rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

