import React, { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { MENU_ITEMS, MenuItemData } from "../data/menuData";
import { CATEGORIES } from "../data/restaurantData";
import type { MenuLocationTarget } from "../App";

interface DigitalMenuSectionProps {
  menuTarget?: MenuLocationTarget | null;
  onSelectDishForModal: (dish: MenuItemData) => void;
}

export const DigitalMenuSection: React.FC<DigitalMenuSectionProps> = ({
  menuTarget,
  onSelectDishForModal,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(menuTarget?.category || "all");
  const [highlightedDishId, setHighlightedDishId] = useState<string | null>(
    menuTarget?.dishId || null
  );

  // Jump to dish location when navigated from a clickable hero/signature image
  useEffect(() => {
    if (!menuTarget) return;
    setSearchQuery("");
    setSelectedCategory(menuTarget.category || "all");

    if (menuTarget.dishId) {
      setHighlightedDishId(menuTarget.dishId);
      const scrollTimer = setTimeout(() => {
        const el = document.getElementById(`dish-${menuTarget.dishId}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 150);

      const clearTimer = setTimeout(() => {
        setHighlightedDishId(null);
      }, 2800);

      return () => {
        clearTimeout(scrollTimer);
        clearTimeout(clearTimer);
      };
    }
  }, [menuTarget]);

  const filteredDishes = useMemo(() => {
    return MENU_ITEMS.filter((dish) => {
      if (selectedCategory !== "all" && dish.category !== selectedCategory) {
        return false;
      }

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchName = dish.name.toLowerCase().includes(query);
        const matchGujName = dish.gujName.toLowerCase().includes(query);
        const matchDesc = dish.description.toLowerCase().includes(query);
        const matchGujDesc = dish.gujDescription.toLowerCase().includes(query);
        if (!matchName && !matchGujName && !matchDesc && !matchGujDesc) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, selectedCategory]);

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
  };

  return (
    <section id="menu-section" className="py-12 sm:py-16 bg-[#FAF6EE] text-[#3D1C1A] relative min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-8 sm:mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-[#5B1316] text-[#FAF6EE] border border-amber-400/30 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>અધિકૃત કાઠીયાવાડી વાનગીઓ • ૧૦૦% શુદ્ધ સીંગતેલ & મિનરલ વોટર</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#4A0D10] tracking-tight font-serif">
            Menu
          </h2>
          <p className="mt-2 text-xs sm:text-base text-[#5A3A31] font-medium">
            Explore our wood-roasted shak, hot tawa rotla, rich paneer gravies, and traditional sweets.
          </p>
        </motion.div>

        {/* Search & Filter Toolbar */}
        <div className="space-y-4 mb-8">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6E171E]" />
            <input
              type="text"
              placeholder="Search dishes by English or Gujarati (e.g., Ringan Olo, રોટલો, Kaju Ganthiya, પનીર)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#6E171E]/25 rounded-2xl pl-12 pr-10 py-3.5 text-sm sm:text-base text-[#3D1C1A] placeholder:text-[#8A6D65] focus:outline-none focus:border-[#6E171E] focus:ring-1 focus:ring-[#6E171E] shadow-md transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6E171E]/70 hover:text-[#6E171E] p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Tabs Grid (Clean Wrapped Layout - No Horizontal Scrollbar) */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 pt-2">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors cursor-pointer flex flex-col items-center ${
                    isSelected
                      ? "bg-[#5B1316] text-[#FAF6EE] shadow-md border border-amber-400/40"
                      : "bg-white text-[#4A2520] hover:bg-[#F3EADA] border border-[#6E171E]/20 shadow-sm"
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`text-[9px] sm:text-[10px] font-normal ${
                      isSelected ? "text-amber-200 font-medium" : "text-[#8B232B]"
                    }`}
                  >
                    {cat.gujName}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-[#5A3A31] mb-6 px-1 font-medium">
          <span>
            Showing <strong className="text-[#5B1316]">{filteredDishes.length}</strong> authentic dishes
          </span>
          <span className="text-[#7A1C24] hidden sm:inline">
            Cooked freshly in 100% Double-Filtered Singtel
          </span>
        </div>

        {/* Dish Cards Grid */}
        {filteredDishes.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-[#6E171E]/20 my-8 shadow-sm">
            <p className="text-lg font-bold text-[#4A0D10]">કોઈ વાનગી મળી નથી</p>
            <p className="text-xs text-[#5A3A31] mt-1">
              No dishes match your active search or filters. Try clearing some filters.
            </p>
            <button
              onClick={clearAllFilters}
              className="mt-4 px-4 py-2 bg-[#5B1316] text-[#FAF6EE] font-bold rounded-xl text-xs cursor-pointer"
            >
              Show All Dishes
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredDishes.map((dish, idx) => {
              const isHighlighted = highlightedDishId === dish.id;
              return (
                <motion.div
                  key={dish.id}
                  id={`dish-${dish.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.4, delay: Math.min((idx % 8) * 0.04, 0.28) }}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectDishForModal(dish)}
                  className={`group relative bg-[#FFFDF9] rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 transition-all cursor-pointer ${
                    isHighlighted
                      ? "border-2 border-[#6E171E] ring-4 ring-amber-400/70 shadow-2xl scale-[1.02]"
                      : "border border-[#6E171E]/15 hover:border-[#6E171E]/55 hover:shadow-lg shadow-sm"
                  }`}
                >
                  {/* Dish Name Only */}
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-[#4A0D10] text-sm sm:text-base group-hover:text-[#7A1C24] transition-colors truncate">
                      {dish.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#8B232B] truncate mt-0.5">
                      {dish.gujName}
                    </p>
                  </div>

                  {/* Dish Price Only */}
                  <div className="shrink-0 bg-[#F3EADA] group-hover:bg-[#5B1316] border border-[#6E171E]/25 px-3 py-1.5 rounded-xl transition-colors">
                    <span className="text-sm sm:text-base font-extrabold text-[#5B1316] group-hover:text-[#FAF6EE] transition-colors">
                      ₹{dish.price}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
