import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ExternalLink, CheckCircle2 } from "lucide-react";
import { OUTLETS } from "../data/restaurantData";

interface OutletsSectionProps {
  onOpenCallModal?: () => void;
}

export const OutletsSection: React.FC<OutletsSectionProps> = () => {
  const isBranchOpenNow = () => {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const istDate = new Date(utc + 3600000 * 5.5);
    const hour = istDate.getHours();
    const min = istDate.getMinutes();
    const timeDec = hour + min / 60;
    return (timeDec >= 11 && timeDec <= 15.5) || (timeDec >= 18.5 && timeDec <= 23.5);
  };

  const isOpen = isBranchOpenNow();

  return (
    <section id="outlets-section" className="py-14 sm:py-20 bg-[#F3EADA] text-[#3D1C1A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-[#FAF6EE] bg-[#5B1316] border border-amber-400/30 px-4 py-1.5 rounded-full shadow-sm">
            Outlets Across Ahmedabad
          </span>
          <h2 className="mt-4 text-2xl sm:text-4xl font-extrabold text-[#4A0D10] font-serif">
            Visit Our Outlets
          </h2>
          <p className="mt-2 text-[#5A3A31] text-xs sm:text-base font-medium">
            Experience the royal hospitality of Saurashtra at our family-friendly outlets in Bapunagar, Naroda, and Vastral.
          </p>
        </motion.div>

        {/* Outlets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {OUTLETS.map((outlet, idx) => {
            const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              outlet.mapQuery || outlet.fullAddress
            )}`;

            return (
              <motion.div
                key={outlet.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className={`rounded-3xl p-5 sm:p-7 flex flex-col justify-between transition-shadow ${
                  outlet.isMain
                    ? "bg-[#FFFDF9] border-2 border-[#6E171E] shadow-xl"
                    : "bg-[#FFFDF9] border border-[#6E171E]/20 hover:border-[#6E171E]/50 shadow-md"
                }`}
              >
                <div>
                  {/* Top Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
                    <span
                      className={`text-[10px] sm:text-[11px] font-extrabold px-3 py-1 rounded-full tracking-wider uppercase ${
                        outlet.isMain
                          ? "bg-[#5B1316] text-[#FAF6EE]"
                          : "bg-[#F3EADA] text-[#5B1316] border border-[#6E171E]/25"
                      }`}
                    >
                      {outlet.tag}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        isOpen
                          ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                          : "bg-amber-100 text-amber-900 border border-amber-300"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isOpen ? "bg-emerald-600 animate-pulse" : "bg-amber-600"
                        }`}
                      />
                      <span>{isOpen ? "Open Now" : "Opens at 6:30 PM"}</span>
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#4A0D10]">{outlet.name}</h3>
                  {outlet.gujaratiName && (
                    <p className="text-xs font-bold text-[#8B232B] mt-0.5">
                      {outlet.gujaratiName}
                    </p>
                  )}

                  {/* Address */}
                  <div className="mt-4 space-y-2.5 text-xs text-[#5A3A31]">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#6E171E] shrink-0 mt-0.5" />
                      <p className="leading-relaxed">{outlet.fullAddress}</p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-[#6E171E] shrink-0" />
                      <p className="font-medium">{outlet.timing}</p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-[#6E171E] shrink-0" />
                      <a
                        href={`tel:${outlet.phone.replace(/[^0-9+]/g, "")}`}
                        className="font-bold text-[#5B1316] hover:underline"
                      >
                        {outlet.phone}
                      </a>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="mt-5 pt-4 border-t border-[#6E171E]/10 space-y-1.5 text-xs text-[#5A3A31]">
                    {outlet.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#6E171E] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 pt-4 border-t border-[#6E171E]/10 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      href={`tel:${outlet.phone.replace(/[^0-9+]/g, "")}`}
                      className="flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#5B1316] to-[#7A1C24] hover:from-[#7A1C24] hover:to-[#8E222B] text-[#FAF6EE] font-bold py-2.5 px-3 rounded-xl text-xs transition-colors cursor-pointer text-center shadow-md"
                    >
                      <Phone className="w-3.5 h-3.5 fill-[#FAF6EE]" />
                      <span>Call Branch</span>
                    </motion.a>

                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      href={googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 bg-[#F3EADA] hover:bg-[#E7D8C0] border border-[#6E171E]/25 text-[#5B1316] font-bold py-2.5 px-3 rounded-xl text-xs transition-colors cursor-pointer text-center"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Directions</span>
                    </motion.a>
                  </div>

                  {outlet.instagram && (
                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      href={outlet.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-white hover:bg-pink-50 border border-[#6E171E]/20 hover:border-pink-400 text-[#5B1316] hover:text-pink-700 font-bold py-2 px-3 rounded-xl text-xs transition-colors cursor-pointer"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                      <span>{outlet.instagramHandle || "Instagram"}</span>
                    </motion.a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
