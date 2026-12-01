import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { PerspectiveHeroSection } from "./components/PerspectiveHeroSection";
import { IntroductionSection } from "./components/IntroductionSection";
import { SignatureSpecialtiesSection } from "./components/SignatureSpecialtiesSection";
import { DigitalMenuSection } from "./components/DigitalMenuSection";
import { OutletsSection } from "./components/OutletsSection";
import { CustomerReviewsSection } from "./components/CustomerReviewsSection";
import { Footer } from "./components/Footer";
import { MobileBottomNav } from "./components/MobileBottomNav";
import { DishDetailModal } from "./components/DishDetailModal";
import { BranchCallModal } from "./components/BranchCallModal";
import { PartyCateringModal } from "./components/PartyCateringModal";
import { Toast } from "./components/Toast";
import { MenuItemData } from "./data/menuData";

export interface MenuLocationTarget {
  category?: string;
  dishId?: string;
  timestamp: number;
}

export function App() {
  const [currentView, setCurrentView] = useState<"home" | "menu">(() => {
    return window.location.hash === "#menu" ? "menu" : "home";
  });

  const [menuTarget, setMenuTarget] = useState<MenuLocationTarget | null>(null);

  // Modals state
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [isCateringModalOpen, setIsCateringModalOpen] = useState(false);
  const [selectedDishForModal, setSelectedDishForModal] = useState<MenuItemData | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#menu") {
        setCurrentView("menu");
      } else {
        setCurrentView("home");
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateToMenu = (target?: { category?: string; dishId?: string }) => {
    if (target) {
      setMenuTarget({ ...target, timestamp: Date.now() });
    } else {
      setMenuTarget({ category: "all", timestamp: Date.now() });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setCurrentView("menu");
    window.location.hash = "menu";
  };

  const navigateToHome = (sectionId?: string) => {
    setCurrentView("home");
    if (sectionId && sectionId !== "top") {
      window.location.hash = sectionId;
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      window.location.hash = "";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#3D1C1A] font-sans selection:bg-[#6E171E] selection:text-[#FAF6EE] overflow-x-hidden">
      {/* Smooth Scroll Progress Indicator */}
      <ScrollProgressBar />

      {/* Sticky Main Navigation */}
      <Navbar
        currentView={currentView}
        onNavigateToHome={navigateToHome}
        onNavigateToMenu={() => navigateToMenu()}
        onOpenCallModal={() => setIsCallModalOpen(true)}
      />

      {/* Main Content Area */}
      <main>
        {currentView === "home" ? (
          <>
            {/* 3D Perspective Hero Section with Clickable Dish Images */}
            <PerspectiveHeroSection
              onExploreMenu={() => navigateToMenu()}
              onSelectDishLocation={(target) => navigateToMenu(target)}
              onOpenCallModal={() => setIsCallModalOpen(true)}
            />

            {/* Authentic Saurashtra Heritage & Purity */}
            <IntroductionSection />

            {/* Signature Specialties Preview & Full Menu CTA */}
            <SignatureSpecialtiesSection
              onOpenMenu={() => navigateToMenu()}
              onSelectDishLocation={(target) => navigateToMenu(target)}
            />

            {/* Outlets */}
            <OutletsSection
              onOpenCallModal={() => setIsCallModalOpen(true)}
            />

            {/* Patron Reviews */}
            <CustomerReviewsSection />
          </>
        ) : (
          /* Dedicated Menu View */
          <DigitalMenuSection
            menuTarget={menuTarget}
            onSelectDishForModal={(dish) => setSelectedDishForModal(dish)}
          />
        )}
      </main>

      {/* Rich Footer */}
      <Footer
        onOpenCatering={() => setIsCateringModalOpen(true)}
        onOpenCallModal={() => setIsCallModalOpen(true)}
        onNavigateToMenu={() => navigateToMenu()}
      />

      {/* Mobile Fixed Bottom Navigation Bar */}
      <MobileBottomNav
        currentView={currentView}
        onNavigateToHome={navigateToHome}
        onNavigateToMenu={() => navigateToMenu()}
        onOpenCallModal={() => setIsCallModalOpen(true)}
      />

      {/* Dish Detail Modal */}
      <DishDetailModal
        dish={selectedDishForModal}
        onClose={() => setSelectedDishForModal(null)}
        onOpenCallModal={() => setIsCallModalOpen(true)}
      />

      {/* Branch Call Modal */}
      <BranchCallModal
        isOpen={isCallModalOpen}
        onClose={() => setIsCallModalOpen(false)}
      />

      {/* Party Catering Modal */}
      <PartyCateringModal
        isOpen={isCateringModalOpen}
        onClose={() => setIsCateringModalOpen(false)}
        onSuccessToast={(msg) => setToastMessage(msg)}
      />

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
}

export default App;
