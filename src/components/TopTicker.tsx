import React from "react";
import { MapPin, PhoneCall, Sparkles } from "lucide-react";

interface TopTickerProps {
  onOpenCatering: () => void;
  onOpenCallModal: () => void;
}

export const TopTicker: React.FC<TopTickerProps> = ({ onOpenCatering, onOpenCallModal }) => {
  return (
    <aside className="bg-[#4A0D10] text-[#FAF6EE] text-xs py-2 px-4 border-b border-amber-400/25 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
        <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
          <span className="bg-[#FAF6EE] text-[#5B1316] font-extrabold px-2.5 py-0.5 rounded text-[11px] tracking-wide uppercase shadow-sm">
            જય જલારામ
          </span>
          <span className="text-[#F5E6D3] font-medium">
            એકવાર પ્રેમથી બોલો જય જલારામ... • ૧૦૦% શુદ્ધ સીંગતેલ અને મિનરલ વોટરમાં બનતું સ્વાદિષ્ટ કાઠીયાવાડી ભોજન
          </span>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-[#F5E6D3] flex-wrap justify-center">
          <a
            href="#outlets-section"
            className="flex items-center gap-1 hover:text-amber-300 transition-colors cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-amber-300" />
            <span>3 Ahmedabad Outlets</span>
          </a>
          <span className="text-amber-200/30">|</span>
          <button
            type="button"
            onClick={onOpenCatering}
            className="flex items-center gap-1 text-amber-200 hover:text-white font-semibold transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>પાર્ટી & કેટરિંગ ઓર્ડર (Min. 35 Persons)</span>
          </button>
          <span className="text-amber-200/30 hidden sm:inline">|</span>
          <button
            type="button"
            onClick={onOpenCallModal}
            className="hidden sm:flex items-center gap-1 hover:text-amber-300 transition-colors cursor-pointer font-medium"
          >
            <PhoneCall className="w-3.5 h-3.5 text-amber-300" />
            <span>સંપર્ક: 97123 97130</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
