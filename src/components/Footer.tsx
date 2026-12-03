import React from "react";
import { Phone, Clock } from "lucide-react";
import { RESTAURANT_INFO, OUTLETS } from "../data/restaurantData";

interface FooterProps {
  onOpenCatering: () => void;
  onOpenCallModal: () => void;
  onNavigateToMenu?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenCatering,
  onOpenCallModal,
  onNavigateToMenu,
}) => {
  return (
    <footer className="bg-[#4A0D10] text-[#F5E6D3] border-t border-amber-400/25 pt-12 sm:pt-16 pb-24 md:pb-12 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mb-10 sm:mb-12">
          {/* Brand Info */}
          <div className="space-y-4 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="w-14 h-14 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-amber-300/60 bg-white p-1 shrink-0 shadow-md">
                <img
                  src="assets/jkd-logo-new.png"
                  alt="Jalaram Kathiyawadi Dhaba"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-[#FAF6EE]">
                  {RESTAURANT_INFO.gujaratiName}
                </h3>
                <p className="text-[11px] text-amber-300 font-medium">
                  {RESTAURANT_INFO.name}
                </p>
              </div>
            </div>

            <p className="text-amber-200 font-medium leading-relaxed">
              "{RESTAURANT_INFO.blessing}"
            </p>
            <p className="text-[#F5E6D3]/80 leading-relaxed italic">
              "{RESTAURANT_INFO.motto}"
            </p>

            <div className="pt-1 text-[11px] text-amber-200 font-semibold space-y-1">
              <p>✓ ૧૦૦% ડબલ ફિલ્ટર શુદ્ધ સીંગતેલ</p>
              <p>✓ ૧૦૦% શુદ્ધ મિનરલ વોટર રસોઈ</p>
              <p>✓ લાઈવ ગરમાગરમ તવા પર બાજરી રોટલા</p>
            </div>

            {/* Social Media Platforms */}
            <div className="pt-2">
              <h4 className="font-bold text-amber-300 text-[11px] tracking-wider uppercase mb-2.5">
                Follow Us On Social Media
              </h4>
              <div className="flex items-center justify-center sm:justify-start gap-2.5 flex-wrap">
                <a
                  href="https://www.youtube.com/@jalaramkathiyawadibhada"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Jalaram Kathiyawadi Dhaba YouTube"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#3A090B] hover:bg-red-600 border border-amber-300/25 hover:border-red-400 text-[#FAF6EE] transition-all hover:scale-105 active:scale-95 shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <span className="font-bold text-[11px]">YouTube</span>
                </a>

                <a
                  href="https://www.instagram.com/jalaramkathiyawadidhaba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#3A090B] hover:bg-pink-600 border border-amber-300/25 hover:border-pink-400 text-[#FAF6EE] transition-all hover:scale-105 active:scale-95 shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <span className="font-bold text-[11px]">Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links (2-col compact grid on mobile, 1-col on sm+) */}
          <div className="space-y-3 text-center sm:text-left">
            <h4 className="font-bold text-amber-300 text-sm tracking-wide uppercase">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2 text-[#F5E6D3]/90">
              <li>
                <a href="#top" className="block py-1 sm:py-0 hover:text-amber-200 transition">
                  Home (મુખ્ય પેજ)
                </a>
              </li>
              <li>
                <a href="#heritage" className="block py-1 sm:py-0 hover:text-amber-200 transition">
                  Heritage (વારસો)
                </a>
              </li>
              <li>
                <button
                  onClick={onNavigateToMenu}
                  className="w-full sm:w-auto py-1 sm:py-0 hover:text-amber-200 transition cursor-pointer text-center sm:text-left"
                >
                  Menu (મેનુ જુઓ)
                </button>
              </li>
              <li>
                <a href="#outlets-section" className="block py-1 sm:py-0 hover:text-amber-200 transition">
                  Outlets (શાખાઓ)
                </a>
              </li>
              <li>
                <a href="#reviews-section" className="block py-1 sm:py-0 hover:text-amber-200 transition">
                  Reviews (અભિપ્રાય)
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenCatering}
                  className="w-full sm:w-auto py-1 sm:py-0 hover:text-amber-200 transition cursor-pointer text-center sm:text-left"
                >
                  Catering (કેટરિંગ)
                </button>
              </li>
              <li className="col-span-2 sm:col-span-1">
                <button
                  onClick={onOpenCallModal}
                  className="w-full sm:w-auto py-1 sm:py-0 hover:text-amber-200 transition cursor-pointer text-center sm:text-left font-semibold text-amber-200 sm:text-[#F5E6D3]/90"
                >
                  Call Outlets (શાખા સંપર્ક)
                </button>
              </li>
            </ul>
          </div>

          {/* Outlets Directory */}
          <div className="space-y-3 md:col-span-2">
            <h4 className="font-bold text-amber-300 text-sm tracking-wide uppercase text-center sm:text-left">
              Outlets
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-2 gap-3 sm:gap-4">
              {OUTLETS.map((outlet, idx) => (
                <div
                  key={outlet.id}
                  className={`p-3.5 rounded-xl bg-[#3A090B] border border-amber-300/20 space-y-1.5 ${
                    idx === 2 ? "lg:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#FAF6EE] leading-snug">{outlet.name}</span>
                    {outlet.isMain && (
                      <span className="text-[9px] bg-amber-400/20 text-amber-200 px-1.5 py-0.5 rounded font-bold shrink-0">
                        MAIN
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#F5E6D3]/75 line-clamp-2">{outlet.shortAddress}</p>
                  <p className="text-amber-300 font-semibold flex items-center gap-1.5 pt-0.5">
                    <Phone className="w-3 h-3 shrink-0" />
                    <a href={`tel:${outlet.phone.replace(/[^0-9+]/g, "")}`} className="hover:underline">
                      {outlet.phone}
                    </a>
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 text-[#F5E6D3]/85 flex items-center justify-center sm:justify-start gap-2 text-center sm:text-left">
              <Clock className="w-4 h-4 text-amber-300 shrink-0" />
              <span>Timings: 11:00 AM - 3:30 PM & 6:30 PM - 11:30 PM (All 7 Days Open)</span>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-6 sm:pt-8 border-t border-amber-300/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-[#F5E6D3]/70 text-[11px] text-center sm:text-left">
          <p>© {new Date().getFullYear()} Jalaram Kathiyawadi Dhaba (જલારામ કાઠીયાવાડી ઢાબા). All rights reserved.</p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <span>Pure Vegetarian Kathiyawadi Restaurant</span>
            <span className="hidden sm:inline">•</span>
            <span>Crafted with love in Ahmedabad</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
