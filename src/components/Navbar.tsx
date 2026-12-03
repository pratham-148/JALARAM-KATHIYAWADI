import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu as MenuIcon, X } from "lucide-react";
import { RESTAURANT_INFO } from "../data/restaurantData";

interface NavbarProps {
  currentView: "home" | "menu";
  onNavigateToHome: (sectionId?: string) => void;
  onNavigateToMenu: () => void;
  onOpenCallModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigateToHome,
  onNavigateToMenu,
  onOpenCallModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoClickCount, setLogoClickCount] = useState(0);
  const [showLogoBlessing, setShowLogoBlessing] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = () => {
    setLogoClickCount((c) => c + 1);
    setShowLogoBlessing(true);
    onNavigateToHome();
  };

  useEffect(() => {
    if (!showLogoBlessing) return;
    const timer = setTimeout(() => setShowLogoBlessing(false), 1600);
    return () => clearTimeout(timer);
  }, [showLogoBlessing, logoClickCount]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-[#FAF6EE]/95 backdrop-blur-md border-b border-[#6E171E]/20 py-2.5 shadow-md"
          : "bg-[#FAF6EE]/90 backdrop-blur-sm border-b border-[#6E171E]/15 py-3.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo & Name with 3D Click Animation */}
        <button
          onClick={handleLogoClick}
          className="relative flex items-center gap-2.5 sm:gap-3 group text-left cursor-pointer focus:outline-none min-w-0 flex-1 md:flex-initial"
          aria-label="Jalaram Kathiyawadi Dhaba Home"
        >
          <div className="relative" style={{ perspective: "600px" }}>
            {/* Burst Ripple Ring on Click */}
            <AnimatePresence>
              {logoClickCount > 0 && (
                <motion.span
                  key={`ripple-${logoClickCount}`}
                  initial={{ scale: 0.85, opacity: 0.8 }}
                  animate={{ scale: 1.85, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#6E171E] bg-amber-400/20"
                />
              )}
            </AnimatePresence>

            {/* 3D Spin + Spring Pop Logo */}
            <motion.div
              key={`logo-${logoClickCount}`}
              initial={logoClickCount > 0 ? { rotateY: 0, scale: 0.9 } : false}
              animate={
                logoClickCount > 0
                  ? { rotateY: 360, scale: [1, 1.18, 0.96, 1] }
                  : { rotateY: 0, scale: 1 }
              }
              whileHover={{ scale: 1.07, rotateZ: 4 }}
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-[#6E171E]/60 shadow-md group-hover:border-[#6E171E] bg-white p-1"
            >
              <img
                src="assets/jkd-logo-new.png"
                alt="Jalaram Kathiyawadi Dhaba Logo"
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "assets/jkd-logo.png";
                }}
              />
            </motion.div>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-sm sm:text-lg text-[#5B1316] tracking-tight leading-tight group-hover:text-[#7A1C24] transition truncate">
                {RESTAURANT_INFO.gujaratiName}
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-[#8B232B] font-semibold tracking-wide truncate">
              {RESTAURANT_INFO.name} • ટેસ્ટ ઓફ સૌરાષ્ટ્ર
            </p>
          </div>

          {/* Floating Blessing Pill on Logo Click */}
          <AnimatePresence>
            {showLogoBlessing && (
              <motion.div
                key={`blessing-${logoClickCount}`}
                initial={{ opacity: 0, y: 6, scale: 0.85 }}
                animate={{ opacity: 1, y: 14, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                className="pointer-events-none absolute left-0 top-full mt-1 bg-[#5B1316] text-[#FAF6EE] border border-amber-300/40 text-[11px] font-bold px-3 py-1 rounded-full shadow-xl whitespace-nowrap z-50"
              >
                🙏 જય જલારામ!
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#4A2520]">
          <button
            onClick={() => onNavigateToHome("top")}
            className={`transition-colors py-1 cursor-pointer ${
              currentView === "home"
                ? "text-[#6E171E] font-extrabold border-b-2 border-[#6E171E]"
                : "hover:text-[#6E171E]"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onNavigateToHome("heritage")}
            className="hover:text-[#6E171E] transition-colors py-1 cursor-pointer"
          >
            Our Heritage
          </button>
          <button
            onClick={onNavigateToMenu}
            className={`transition-colors py-1 cursor-pointer ${
              currentView === "menu"
                ? "text-[#6E171E] font-extrabold border-b-2 border-[#6E171E]"
                : "hover:text-[#6E171E]"
            }`}
          >
            Menu
          </button>
          <button
            onClick={() => onNavigateToHome("outlets-section")}
            className="hover:text-[#6E171E] transition-colors py-1 cursor-pointer"
          >
            Outlets
          </button>
          <button
            onClick={() => onNavigateToHome("reviews-section")}
            className="hover:text-[#6E171E] transition-colors py-1 cursor-pointer"
          >
            Reviews
          </button>
        </nav>

        {/* Call Action Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenCallModal}
            className="hidden md:flex items-center gap-2 bg-gradient-to-r from-[#5B1316] to-[#7A1C24] hover:from-[#7A1C24] hover:to-[#8E222B] text-[#FAF6EE] font-bold px-4 py-2 sm:py-2.5 rounded-xl shadow-md transition-colors cursor-pointer text-xs sm:text-sm"
          >
            <Phone className="w-4 h-4 fill-[#FAF6EE]" />
            <span>Call Outlets</span>
          </motion.button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#5B1316] hover:bg-[#F3EADA] rounded-xl bg-white border border-[#6E171E]/20 transition cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden bg-[#FAF6EE] border-b border-[#6E171E]/20 px-5 py-6 space-y-4 shadow-xl"
          >
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8B232B]">
                Navigation
              </span>
              <div className="grid grid-cols-2 gap-2 pt-1 text-sm font-medium">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateToHome("top");
                  }}
                  className={`p-2.5 rounded-lg text-left transition ${
                    currentView === "home"
                      ? "bg-[#6E171E] text-[#FAF6EE] font-bold"
                      : "bg-[#F3EADA] text-[#4A2520]"
                  }`}
                >
                  🏠 Home
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateToMenu();
                  }}
                  className={`p-2.5 rounded-lg text-left transition ${
                    currentView === "menu"
                      ? "bg-[#6E171E] text-[#FAF6EE] font-bold"
                      : "bg-[#F3EADA] text-[#4A2520]"
                  }`}
                >
                  🍛 Menu
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateToHome("heritage");
                  }}
                  className="p-2.5 bg-[#F3EADA] rounded-lg text-[#4A2520] text-left hover:text-[#6E171E]"
                >
                  🏺 Our Heritage
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateToHome("outlets-section");
                  }}
                  className="p-2.5 bg-[#F3EADA] rounded-lg text-[#4A2520] text-left hover:text-[#6E171E]"
                >
                  📍 Outlets
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateToHome("reviews-section");
                  }}
                  className="p-2.5 bg-[#F3EADA] rounded-lg text-[#4A2520] text-left hover:text-[#6E171E]"
                >
                  ⭐ Reviews
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCallModal();
                  }}
                  className="p-2.5 bg-[#5B1316] rounded-lg text-[#FAF6EE] font-bold text-left hover:bg-[#7A1C24]"
                >
                  📞 Call Outlets
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
