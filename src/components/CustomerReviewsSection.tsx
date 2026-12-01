import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { REVIEWS } from "../data/restaurantData";

export const CustomerReviewsSection: React.FC = () => {
  return (
    <section id="reviews-section" className="py-14 sm:py-20 bg-[#FAF6EE] text-[#3D1C1A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header with Rating Summary */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 sm:mb-12 text-center md:text-left"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#FAF6EE] bg-[#5B1316] border border-amber-400/30 px-4 py-1.5 rounded-full shadow-sm">
              Patron Testimonials (ગ્રાહકોના અભિપ્રાય)
            </span>
            <h2 className="mt-4 text-2xl sm:text-4xl font-extrabold text-[#4A0D10] font-serif">
              Loved by Thousands Across Ahmedabad
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#5A3A31] font-medium">
              Real dining experiences from families who cherish authentic Kathiyawadi flavors.
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="flex items-center gap-3 bg-[#FFFDF9] border border-[#6E171E]/25 px-5 py-3 rounded-2xl shadow-md"
          >
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <div className="border-l border-[#6E171E]/20 pl-3 text-left">
              <span className="text-xl font-extrabold text-[#4A0D10]">4.9</span>
              <span className="text-xs text-[#5A3A31] block font-semibold">
                15,000+ Happy Guests
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {REVIEWS.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-[#FFFDF9] border border-[#6E171E]/15 rounded-3xl p-5 sm:p-6 flex flex-col justify-between hover:border-[#6E171E]/45 transition-colors shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#7A5950] font-medium">{rev.date}</span>
                </div>

                <Quote className="w-7 h-7 text-[#6E171E]/25 mb-2" />
                <p className="text-xs sm:text-sm text-[#4A2520] leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-5 mt-4 border-t border-[#6E171E]/10 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-[#4A0D10]">{rev.author}</h4>
                  <p className="text-[11px] text-[#7A5950]">{rev.city}</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[#8B232B] font-bold uppercase block">
                    Favorite
                  </span>
                  <span className="text-xs text-[#4A2520] font-semibold">{rev.favoriteDish}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
