import React from "react";
import { X, ShieldCheck, Flame, Leaf, Phone } from "lucide-react";
import { MenuItemData } from "../data/menuData";

interface DishDetailModalProps {
  dish: MenuItemData | null;
  onClose: () => void;
  onOpenCallModal?: () => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  dish,
  onClose,
}) => {
  if (!dish) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A0608]/75 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#FAF6EE] border border-[#6E171E]/30 rounded-3xl overflow-hidden shadow-2xl text-[#3D1C1A] max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-[#FAF6EE] hover:text-white rounded-full bg-[#4A0D10]/80 hover:bg-[#4A0D10] backdrop-blur-md transition cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image */}
        <div className="relative h-64 sm:h-72 w-full bg-[#4A0D10] overflow-hidden shrink-0">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "assets/kathiyawadi-thali-hero.jpg";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2A0608]/90 via-[#2A0608]/25 to-transparent" />

          {dish.isJain && (
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="flex items-center gap-1 bg-emerald-700/95 text-white text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md shadow-md">
                <Leaf className="w-3.5 h-3.5" />
                <span>જૈન ઓપ્શન (Pure Jain)</span>
              </span>
            </div>
          )}

          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <div>
              <span className="text-2xl sm:text-3xl font-extrabold text-white drop-shadow-md">
                ₹{dish.price}
              </span>
              <span className="text-[#F5E6D3] text-xs ml-2 font-medium">/ {dish.portion}</span>
            </div>
            {dish.isSpicy && (
              <span className="flex items-center gap-1 bg-red-700/95 text-white text-xs px-2.5 py-1 rounded-full font-semibold">
                <Flame className="w-3.5 h-3.5" />
                <span>ચટાકેદાર તીખું (Spicy)</span>
              </span>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#4A0D10] font-serif">
              {dish.name}
            </h3>
            <p className="text-base font-bold text-[#8B232B] mt-0.5">
              {dish.gujName}
            </p>
          </div>

          {dish.gujDescription && (
            <div className="bg-[#F3EADA] border border-[#6E171E]/20 rounded-xl p-3.5">
              <p className="text-[#4A0D10] text-xs sm:text-sm font-medium leading-relaxed">
                "{dish.gujDescription}"
              </p>
            </div>
          )}

          {dish.description && (
            <p className="text-[#5A3A31] text-xs sm:text-sm leading-relaxed">
              {dish.description}
            </p>
          )}

          {/* Purity Assurance Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#6E171E]/15 shadow-sm">
              <ShieldCheck className="w-5 h-5 text-[#6E171E] shrink-0" />
              <div className="text-xs">
                <span className="font-bold text-[#4A0D10] block">૧૦૦% શુદ્ધ સીંગતેલ</span>
                <span className="text-[#5A3A31] text-[11px]">Double-Filtered Groundnut Oil</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-[#6E171E]/15 shadow-sm">
              <ShieldCheck className="w-5 h-5 text-sky-700 shrink-0" />
              <div className="text-xs">
                <span className="font-bold text-sky-900 block">૧૦૦% મિનરલ વોટર</span>
                <span className="text-[#5A3A31] text-[11px]">Hygienic RO Mineral Cooking</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="p-4 sm:p-5 bg-[#F3EADA] border-t border-[#6E171E]/15 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-white hover:bg-[#FAF6EE] border border-[#6E171E]/25 text-[#5B1316] rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer"
          >
            Close
          </button>

          <a
            href="tel:+919712397130"
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#5B1316] to-[#7A1C24] hover:from-[#7A1C24] hover:to-[#8E222B] text-[#FAF6EE] font-bold px-4 py-2.5 rounded-xl shadow-md transition text-xs sm:text-sm cursor-pointer"
          >
            <Phone className="w-4 h-4 fill-[#FAF6EE]" />
            <span>Call for Parcel: +91 97123 97130</span>
          </a>
        </div>
      </div>
    </div>
  );
};
