import React from "react";
import { Home, Utensils, MapPin, Phone } from "lucide-react";

interface MobileBottomNavProps {
  currentView: "home" | "menu";
  onNavigateToHome: (sectionId?: string) => void;
  onNavigateToMenu: () => void;
  onOpenCallModal: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentView,
  onNavigateToHome,
  onNavigateToMenu,
  onOpenCallModal,
}) => {
  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF6EE]/98 border-t border-[#6E171E]/25 backdrop-blur-md px-4 py-2 shadow-2xl safe-area-inset-bottom"
      aria-label="Mobile Navigation"
    >
      <div className="grid grid-cols-4 gap-2 text-center text-xs font-bold text-[#7A5950]">
        <button
          onClick={() => onNavigateToHome("top")}
          className={`flex flex-col items-center justify-center py-1 transition cursor-pointer ${currentView === "home" ? "text-[#5B1316] font-extrabold" : "hover:text-[#5B1316]"
            }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span>Home</span>
        </button>

        <button
          onClick={onNavigateToMenu}
          className={`flex flex-col items-center justify-center py-1 transition cursor-pointer ${currentView === "menu" ? "text-[#5B1316] font-extrabold" : "hover:text-[#5B1316]"
            }`}
        >
          <Utensils className="w-5 h-5 mb-0.5" />
          <span>Menu</span>
        </button>

        <button
          onClick={() => onNavigateToHome("outlets-section")}
          className="flex flex-col items-center justify-center py-1 hover:text-[#5B1316] transition cursor-pointer"
        >
          <MapPin className="w-5 h-5 mb-0.5" />
          <span>Outlets</span>
        </button>

        <button
          onClick={onOpenCallModal}
          className="flex flex-col items-center justify-center py-1 hover:text-[#5B1316] transition cursor-pointer"
        >
          <Phone className="w-5 h-5 mb-0.5" />
          <span>Call</span>
        </button>
      </div>
    </nav>
  );
};
