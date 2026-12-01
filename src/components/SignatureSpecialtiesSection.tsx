import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

interface SignatureSpecialtiesSectionProps {
  onOpenMenu: () => void;
  onSelectDishLocation: (target: { category?: string; dishId?: string }) => void;
}

const SIGNATURE_HIGHLIGHTS = [
  {
    name: "Ringan Nu Bharthu (Olo)",
    gujName: "રીંગણનો ઓળો",
    price: 190,
    desc: "Roasted over live coal embers, infused with fragrant garlic and double-filtered singtel.",
    image: "assets/kathiyawadi-shak-trio.jpg",
    badge: "Most Loved",
    category: "kathiyawadi-shak",
    dishId: "ks-12",
  },
  {
    name: "Tawa Bajari No Rotlo",
    gujName: "તવા બાજરી રોટલો",
    price: 35,
    desc: "Hand-patted and baked fresh on traditional desi tawa, served with desi cow ghee.",
    image: "assets/bajri-rotlo.jpg",
    badge: "Desi Tawa",
    category: "angaro-ki-mehfil",
    dishId: "akm-3",
  },
  {
    name: "Sp. Kaju Ganthiya Shak",
    gujName: "કાજુ ગાંઠીયા શાક",
    price: 210,
    desc: "Crunchy Bhavnagari ganthiya and whole cashews in rich spiced Kathiyawadi tomato gravy.",
    image: "assets/kaju.png",
    badge: "Chef Special",
    category: "kathiyawadi-shak",
    dishId: "ks-22",
  },
  {
    name: "Desi Bajari Churmu Ladoo",
    gujName: "બાજરી ચુરમું લાડુ",
    price: 90,
    desc: "Crumbled hot rotla sweetened with organic jaggery and laden with fragrant pure ghee.",
    image: "assets/bchurmu.png",
    badge: "Traditional Sweet",
    category: "sweets",
    dishId: "sw-4",
  },
];

export const SignatureSpecialtiesSection: React.FC<SignatureSpecialtiesSectionProps> = ({
  onOpenMenu,
  onSelectDishLocation,
}) => {
  return (
    <section className="py-14 sm:py-20 bg-[#FAF6EE] text-[#3D1C1A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-[#5B1316] text-[#FAF6EE] border border-amber-400/30 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>અમારા ખાસ સ્વાદ • Signature Dhaba Highlights</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#4A0D10] font-serif">
            Iconic Kathiyawadi Specialties
          </h2>
          <p className="mt-2 text-[#5A3A31] text-xs sm:text-base font-medium">
            Every dish tells a story of Saurashtra culinary heritage, prepared in 100% double-filtered groundnut oil and pure mineral water.
          </p>
        </motion.div>

        {/* 4 Iconic Dish Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-10 sm:mb-12">
          {SIGNATURE_HIGHLIGHTS.map((dish, idx) => (
            <motion.div
              key={dish.name}
              onClick={() =>
                onSelectDishLocation({
                  category: dish.category,
                  dishId: dish.dishId,
                })
              }
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              className="group bg-[#FFFDF9] border border-[#6E171E]/15 rounded-3xl overflow-hidden hover:border-[#6E171E]/60 hover:shadow-xl transition-colors flex flex-col justify-between shadow-md cursor-pointer"
            >
              <div className="relative h-48 w-full bg-[#4A0D10] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "assets/kathiyawadi-thali-hero.jpg";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A0608]/80 via-transparent to-black/15" />
                <span className="absolute bottom-3 left-3 bg-[#FAF6EE]/95 backdrop-blur-md text-[#5B1316] text-sm font-extrabold px-2.5 py-1 rounded-lg border border-[#6E171E]/25 shadow">
                  ₹{dish.price}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base text-[#4A0D10] group-hover:text-[#7A1C24] transition-colors">
                    {dish.name}
                  </h3>
                  <p className="text-xs font-bold text-[#8B232B] mt-0.5">
                    {dish.gujName}
                  </p>
                  <p className="text-xs text-[#5A3A31] mt-2 leading-relaxed">
                    {dish.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Big Maroon Banner CTA to Open Full Menu */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#4A0D10] via-[#6E171E] to-[#4A0D10] border border-amber-400/35 p-6 sm:p-10 shadow-2xl text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              અધિકૃત કાઠીયાવાડી વાનગીઓ • Authentic Dhaba Menu
            </span>
            <h3 className="text-xl sm:text-3xl font-extrabold text-[#FAF6EE] font-serif">
              Craving More? Explore Our Menu
            </h3>
            <p className="text-xs sm:text-sm text-[#F5E6D3]">
              Browse our complete selection of Kathiyawadi Shak, Paneer Specials, Desi Tawa Rotla, Basmati Khichdi, Jain preparations, and Farsan.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-center shrink-0">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenMenu}
              className="flex items-center gap-2 bg-[#FAF6EE] hover:bg-amber-100 text-[#5B1316] font-black px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl shadow-xl transition-colors cursor-pointer text-xs sm:text-sm"
            >
              <span>View Menu</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
