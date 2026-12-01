import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Flame, Droplets, Heart, Sparkles, CheckCircle2 } from "lucide-react";

const PILLARS = [
  {
    icon: Flame,
    iconBg: "bg-[#6E171E]/10 text-[#6E171E]",
    title: "લાઈવ ગરમાગરમ તવા રોટલા",
    subtitle: "Live Desi Tawa Rotla",
    subtitleColor: "text-[#8B232B]",
    desc: "Crisp yet soft Bajri & Makai rotla hand-patted and baked live on traditional tawas, served piping hot with desi butter & jaggery.",
  },
  {
    icon: ShieldCheck,
    iconBg: "bg-[#6E171E]/10 text-[#6E171E]",
    title: "૧૦૦% શુદ્ધ સીંગતેલ",
    subtitle: "Double Filtered Groundnut Oil",
    subtitleColor: "text-[#8B232B]",
    desc: "We never use palm oil or cheap blends. Every single Kathiyawadi sabzi and farsan is prepared purely in double-filtered groundnut oil.",
  },
  {
    icon: Droplets,
    iconBg: "bg-sky-100 text-sky-700",
    title: "૧૦૦% મિનરલ વોટર",
    subtitle: "Pure Mineral Water Cooking",
    subtitleColor: "text-sky-700",
    desc: "Every preparation—from aromatic kadhi and slow-cooked dal khichdi to gravies—is crafted exclusively using hygienic RO mineral water.",
  },
  {
    icon: Heart,
    iconBg: "bg-emerald-100 text-emerald-700",
    title: "પવિત્ર જૈન રસોઈ",
    subtitle: "Strict Jain & Swaminarayan",
    subtitleColor: "text-emerald-700",
    desc: "Dedicated sanitized utensils and pure Jain options without onion, garlic, or root vegetables so every family member dines with complete peace of mind.",
  },
];

export const IntroductionSection: React.FC = () => {
  return (
    <section id="heritage" className="py-14 sm:py-20 bg-[#F3EADA] text-[#3D1C1A] relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(110,23,30,0.06)_0%,transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-[#5B1316] text-[#FAF6EE] border border-amber-400/30 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>ટેસ્ટ ઓફ સૌરાષ્ટ્ર • જુના અને જાણીતા</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#4A0D10] tracking-tight font-serif">
            અસલ સૌરાષ્ટ્રનો સ્વાદ અને પરંપરા
          </h2>
          <p className="mt-2 text-base sm:text-xl font-bold text-[#7A1C24]">
            "સારું લાગે તો સૌને કેહજો, ખરાબ લાગે તો અમને કહેજો"
          </p>
          <p className="mt-3 text-[#5A3A31] text-xs sm:text-base leading-relaxed font-medium">
            Welcome to <strong className="text-[#5B1316]">Jalaram Kathiyawadi Dhaba</strong>. For years, we have brought the rustic warmth, rich spices, and earthen aromas of Saurashtra villages right to Ahmedabad across our family dining outlets.
          </p>
        </motion.div>

        {/* 4 Pillars Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                className="p-5 sm:p-6 rounded-2xl bg-[#FFFDF9] border border-[#6E171E]/15 hover:border-[#6E171E]/50 transition-colors shadow-md"
              >
                <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl ${pillar.iconBg} flex items-center justify-center mb-4`}>
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#4A0D10]">{pillar.title}</h3>
                <p className={`text-xs ${pillar.subtitleColor} font-bold mt-0.5`}>{pillar.subtitle}</p>
                <p className="text-xs text-[#5A3A31] mt-2.5 leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Visual Heritage Showcase Banner (Royal Maroon Card) */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center bg-gradient-to-br from-[#5B1316] via-[#6E171E] to-[#4A0D10] text-[#FAF6EE] border border-amber-400/30 rounded-3xl p-6 sm:p-10 shadow-2xl"
        >
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
              The Legend of Kathiyawad
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug font-serif">
              Every Meal Cooked Fresh to Order
            </h3>
            <p className="text-[#F5E6D3] text-xs sm:text-sm leading-relaxed">
              At Jalaram Kathiyawadi Dhaba, nothing is pre-cooked or stored in bulk. When you place your order, our kitchen masters begin roasting the brinjals for Ringan Olo, hand-patting your rotla, and tossing the spices in pure singtel.
            </p>
            <div className="space-y-2 pt-2 text-xs sm:text-sm text-amber-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span>15-20 minutes fresh preparation guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Authentic garlic tikhari and fresh buttermilk</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Double-filtered Singtel aroma that reminds you of home</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="rounded-2xl overflow-hidden border-2 border-amber-300/40 shadow-lg h-36 sm:h-52"
            >
              <img
                src="assets/bajri-rotlo.jpg"
                alt="Hot Tawa Bajri Rotlo"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="rounded-2xl overflow-hidden border-2 border-amber-300/40 shadow-lg h-36 sm:h-52"
            >
              <img
                src="assets/kathiyawadi-shak-trio.jpg"
                alt="Kathiyawadi Shak Trio"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
