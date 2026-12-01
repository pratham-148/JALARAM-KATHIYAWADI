import React from "react";
import { X, Phone, MapPin, Clock } from "lucide-react";
import { OUTLETS } from "../data/restaurantData";

interface BranchCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BranchCallModal: React.FC<BranchCallModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A0608]/75 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#FAF6EE] border border-[#6E171E]/30 rounded-2xl p-6 shadow-2xl text-[#3D1C1A] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#5B1316] hover:text-[#4A0D10] rounded-full bg-[#F3EADA] hover:bg-[#E7D8C0] transition cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#5B1316] flex items-center justify-center text-[#FAF6EE] shadow-md">
            <Phone className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#4A0D10] font-serif">
              Call Our Outlets (શાખાઓ પર સંપર્ક કરો)
            </h3>
            <p className="text-xs text-[#5A3A31] mt-0.5">
              Direct manager phone numbers for table inquiries, instant parcel, and orders.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {OUTLETS.map((outlet) => (
            <div
              key={outlet.id}
              className={`p-4 rounded-xl border ${
                outlet.isMain
                  ? "bg-white border-[#6E171E] ring-1 ring-[#6E171E]/30 shadow-md"
                  : "bg-white border-[#6E171E]/20 shadow-sm"
              } transition-all hover:border-[#6E171E]`}
            >
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#4A0D10]">{outlet.name}</span>
                    {outlet.isMain && (
                      <span className="bg-[#5B1316] text-[#FAF6EE] text-[10px] px-2 py-0.5 rounded font-semibold uppercase">
                        Main Flagship
                      </span>
                    )}
                  </div>
                  {outlet.gujaratiName && (
                    <p className="text-xs text-[#8B232B] font-semibold mt-0.5">{outlet.gujaratiName}</p>
                  )}
                  <p className="text-xs text-[#5A3A31] flex items-center gap-1 mt-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#6E171E] shrink-0" />
                    <span>{outlet.shortAddress}</span>
                  </p>
                  <p className="text-xs text-[#5A3A31] flex items-center gap-1 mt-1">
                    <Clock className="w-3.5 h-3.5 text-[#6E171E] shrink-0" />
                    <span>{outlet.timing}</span>
                  </p>
                </div>

                <a
                  href={`tel:${outlet.phone.replace(/[^0-9+]/g, "")}`}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-[#5B1316] to-[#7A1C24] hover:from-[#7A1C24] hover:to-[#8E222B] text-[#FAF6EE] font-bold px-4 py-2.5 rounded-xl shadow-md transition text-sm cursor-pointer mt-2 sm:mt-0"
                >
                  <Phone className="w-4 h-4 fill-[#FAF6EE]" />
                  <span>Call {outlet.phone}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-[#6E171E]/15 flex items-center justify-between text-xs text-[#5A3A31]">
          <span className="font-semibold text-[#5B1316]">૧૦૦% શુદ્ધ સીંગતેલ અને મિનરલ વોટર ભોજન</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#F3EADA] hover:bg-[#E7D8C0] text-[#5B1316] text-xs font-bold transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
