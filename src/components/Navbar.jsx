import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, MessageCircle, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PROPERTY, buildWhatsAppUrl } from "../data/propertyData";

const NAV_ITEMS = [
  { label: "Home", to: "/", num: "01" },
  { label: "About", to: "/about", num: "02" },
  { label: "Stay", to: "/stay", num: "03" },
  { label: "Experiences", to: "/experiences", num: "04" },
  { label: "Gallery", to: "/gallery", num: "05" },
  { label: "Explore Kodaikanal", to: "/explore", num: "06" },
  { label: "Contact", to: "/contact", num: "07" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const solid = scrolled || !isHome;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          solid
            ? "bg-[#F6F3EA]/95 backdrop-blur-md border-b border-[#183D2B]/12 py-3.5 text-[#183D2B]"
            : "bg-gradient-to-b from-[#183D2B]/70 to-transparent py-5 text-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10 flex items-center justify-between gap-2">
          {/* Left Architectural Wordmark */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <div
              className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center font-serif text-lg font-bold border transition-colors ${
                solid
                  ? "bg-[#183D2B] text-[#F6F3EA] border-[#183D2B]"
                  : "bg-white/15 text-white border-white/30 backdrop-blur-sm"
              }`}
            >
              S
            </div>
            <div className="min-w-0">
              <span className="font-serif text-lg sm:text-xl md:text-2xl font-semibold tracking-tight block leading-none truncate">
                {PROPERTY.name}
              </span>
              <span
                className={`text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.24em] uppercase block mt-0.5 truncate ${
                  solid ? "text-[#244B35]" : "text-[#D8C9AD]"
                }`}
              >
                Poondi · Kodaikanal
              </span>
            </div>
          </Link>

          {/* Right Compact Controls */}
          <div className="flex items-center gap-3">
            <nav className="hidden xl:flex items-center gap-6 mr-3 text-xs tracking-[0.14em] uppercase font-medium">
              {NAV_ITEMS.slice(0, 6).map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`py-1 border-b-2 transition-colors ${
                    pathname === item.to
                      ? solid
                        ? "border-[#183D2B] text-[#183D2B]"
                        : "border-[#D8C9AD] text-white"
                      : "border-transparent opacity-80 hover:opacity-100"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold tracking-[0.12em] uppercase transition-all ${
                solid
                  ? "bg-[#183D2B] text-[#F6F3EA] hover:bg-[#244B35]"
                  : "bg-[#F6F3EA] text-[#183D2B] hover:bg-[#D8C9AD]"
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Book via WhatsApp
            </a>

            <button
              type="button"
              aria-label="Open Navigation Drawer"
              onClick={() => setDrawerOpen(true)}
              className={`inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3 sm:px-3.5 py-2.5 rounded-lg border text-xs tracking-[0.14em] uppercase font-medium cursor-pointer transition-colors ${
                solid
                  ? "border-[#183D2B]/25 hover:bg-[#183D2B]/5"
                  : "border-white/30 hover:bg-white/10"
              }`}
            >
              <Menu className="w-4 h-4" />
              <span className="hidden md:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Architectural Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-[#183D2B]/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#183D2B] text-[#F6F3EA] p-6 sm:p-8 md:p-10 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col justify-between shadow-2xl overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[#A8B89A]/20 pb-4 sm:pb-5">
                <div>
                  <p className="font-serif text-xl sm:text-2xl">{PROPERTY.name}</p>
                  <p className="text-[10px] tracking-[0.24em] uppercase text-[#A8B89A]">
                    {PROPERTY.location}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close Menu"
                  onClick={() => setDrawerOpen(false)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 rounded-lg border border-[#A8B89A]/30 hover:bg-[#244B35] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="my-5 sm:my-8 flex flex-col gap-1 sm:gap-2">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`group flex items-center justify-between py-3 sm:py-3.5 border-b border-[#A8B89A]/15 transition-colors ${
                      pathname === item.to ? "text-[#D8C9AD]" : "hover:text-[#D8C9AD]"
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5 sm:gap-4">
                      <span className="text-xs font-mono text-[#A8B89A]">
                        {item.num}
                      </span>
                      <span className="font-serif text-xl sm:text-2xl md:text-3xl">
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </nav>

              <div className="space-y-3 pt-4">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 bg-[#F6F3EA] text-[#183D2B] py-4 rounded-lg text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#D8C9AD] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book via WhatsApp
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

