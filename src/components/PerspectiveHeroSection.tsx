import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ChevronDown, Utensils, Phone } from "lucide-react";

interface PerspectiveHeroSectionProps {
  onExploreMenu: () => void;
  onSelectDishLocation: (target: { category?: string; dishId?: string }) => void;
  onOpenCallModal: () => void;
}

const HERO_DISHES = [
  {
    src: "assets/kathiyawadi-thali-hero.jpg",
    title: "Kathiyawadi Grand Thali",
    gujTitle: "કાઠીયાવાડી ભવ્ય થાળી",
    tag: "Royal Saurashtra Dining",
    category: "today-specials",
    dishId: "ts-1",
  },
  {
    src: "assets/kathiyawadi-shak-trio.jpg",
    title: "Ringan Nu Bharthu (Olo)",
    gujTitle: "રીંગણનો ઓળો",
    tag: "Wood-Fired Roasted",
    category: "kathiyawadi-shak",
    dishId: "ks-12",
  },
  {
    src: "assets/bajri-rotlo.jpg",
    title: "Tawa Bajari No Rotlo",
    gujTitle: "તવા બાજરી રોટલો",
    tag: "Desi Tawa Fresh",
    category: "angaro-ki-mehfil",
    dishId: "akm-3",
  },
  {
    src: "assets/kaju.png",
    title: "Kaju Ganthiya Shak",
    gujTitle: "કાજુ ગાંઠીયા શાક",
    tag: "Signature Special",
    category: "kathiyawadi-shak",
    dishId: "ks-22",
  },
  {
    src: "assets/lasuni- panner.png",
    title: "Lasuni Paneer",
    gujTitle: "લસુની પનીર",
    tag: "Rich Garlic Sauté",
    category: "paneer-ki-bahar",
    dishId: "pkb-14",
  },
  {
    src: "assets/bhakhari.png",
    title: "Desi Ghee Bhakhari",
    gujTitle: "દેશી ઘી ભાખરી",
    tag: "Crispy Golden",
    category: "angaro-ki-mehfil",
    dishId: "akm-6",
  },
  {
    src: "assets/bchurmu.png",
    title: "Bajari Churmu Ladoo",
    gujTitle: "બાજરી ચુરમું લાડુ",
    tag: "Pure Desi Ghee",
    category: "sweets",
    dishId: "sw-4",
  },
  {
    src: "assets/rotalo.png",
    title: "Garlic Butter Rotlo",
    gujTitle: "લસણ માખણ રોટલો",
    tag: "Hot Tawa Baked",
    category: "angaro-ki-mehfil",
    dishId: "akm-3",
  },
  {
    src: "assets/undhiyu-khichdi.jpg",
    title: "Rajwadi Kadhi Khichdi",
    gujTitle: "રાજવાડી કઢી ખીચડી",
    tag: "Saurashtra Soul Food",
    category: "basmati-ki-bahar",
    dishId: "bkb-3",
  },
];

export const PerspectiveHeroSection: React.FC<PerspectiveHeroSectionProps> = ({
  onExploreMenu,
  onSelectDishLocation,
  onOpenCallModal,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Mouse 3D camera tilt
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const stageRotateX = useSpring(rawRotateX, { stiffness: 90, damping: 22 });
  const stageRotateY = useSpring(rawRotateY, { stiffness: 90, damping: 22 });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || isMobile || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(nx * 10);
    rawRotateX.set(-ny * 8);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Scroll-linked parallax transforms
  const ringsScale = useTransform(scrollYProgress, [0, 1], [1, 1.28]);
  const ringsOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const carouselY = useTransform(scrollYProgress, [0, 1], [0, 35]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_DISHES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % HERO_DISHES.length);
  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_DISHES.length) % HERO_DISHES.length);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  // Compute true 3D transform target for each card relative to activeIndex
  const getCard3DProps = (idx: number) => {
    const len = HERO_DISHES.length;
    let diff = idx - activeIndex;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;

    if (diff === 0) {
      return {
        x: 0,
        z: 60,
        rotateY: 0,
        scale: 1,
        opacity: 1,
        zIndex: 30,
      };
    }
    if (diff === 1 || diff === -1) {
      return {
        x: diff * (isMobile ? 115 : 250),
        z: -140,
        rotateY: diff * -30,
        scale: 0.82,
        opacity: 0.82,
        zIndex: 20,
      };
    }
    if (diff === 2 || diff === -2) {
      return {
        x: diff * (isMobile ? 165 : 370),
        z: -320,
        rotateY: diff * -42,
        scale: 0.64,
        opacity: isMobile ? 0 : 0.42,
        zIndex: 10,
      };
    }
    return {
      x: 0,
      z: -480,
      rotateY: 0,
      scale: 0.5,
      opacity: 0,
      zIndex: 1,
    };
  };

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[88vh] sm:min-h-[90vh] w-full overflow-hidden bg-gradient-to-b from-[#FAF6EE] via-[#F3E7D3] to-[#FAF6EE] text-[#3D1C1A] flex flex-col justify-between py-8 sm:py-10 px-4 sm:px-6 select-none"
    >
      {/* Royal Cream & Maroon Ambient Design Elements */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(110,23,30,0.10)_0%,rgba(180,83,9,0.06)_45%,transparent_75%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#7A1C24_1px,transparent_1px)] opacity-10 [background-size:28px_28px]" />

      {/* Scroll-Parallax Rotating Maroon Rings */}
      <motion.div
        style={reduceMotion ? undefined : { scale: ringsScale, opacity: ringsOpacity }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[62vmin] h-[62vmin] rounded-full border border-[#6E171E]/15 animate-[spin_60s_linear_infinite]" />
        <div className="absolute w-[88vmin] h-[88vmin] rounded-full border border-dashed border-[#6E171E]/15 animate-[spin_90s_linear_infinite_reverse]" />
      </motion.div>

      {/* Floating Ambient Particles */}
      {!reduceMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ y: [0, -18, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-14 left-[18%] w-2.5 h-2.5 rounded-full bg-[#7A1C24]/30 blur-[1px]"
          />
          <motion.div
            animate={{ y: [0, -24, 0], opacity: [0.25, 0.65, 0.25] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            className="absolute bottom-24 right-[22%] w-3 h-3 rounded-full bg-amber-600/30 blur-[1.5px]"
          />
          <motion.div
            animate={{ y: [0, 16, 0], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
            className="absolute top-1/3 left-[10%] w-2.5 h-2.5 rounded-full bg-[#6E171E]/25 blur-[1px]"
          />
          <motion.div
            animate={{ y: [0, -14, 0], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="absolute top-1/4 right-[12%] w-2 h-2 rounded-full bg-amber-700/35 blur-[1px]"
          />
        </div>
      )}

      {/* Top Hero Typography */}
      <motion.div
        style={reduceMotion ? undefined : { y: textY }}
        className="relative z-10 max-w-4xl mx-auto text-center pt-3 sm:pt-4"
      >
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#4A0D10] font-serif drop-shadow-sm leading-tight"
        >
          TASTE OF{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7A1C24] via-[#B45309] to-[#6E171E]">
            SAURASHTRA.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 text-sm sm:text-xl font-bold text-[#6E171E] font-sans tracking-wide"
        >
          જલારામ કાઠીયાવાડી ઢાબા • અસલ દેશી કાઠીયાવાડી સ્વાદ
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 max-w-2xl mx-auto text-xs sm:text-sm text-[#5A3A31] leading-relaxed font-medium px-2"
        >
          Hot Bajri Rotla, Ringan Bharthu, Sev Tameta, Kaju Ganthiya, and Pure Dal Khichdi cooked purely in double-filtered groundnut oil across our Ahmedabad outlets.
        </motion.p>
      </motion.div>

      {/* Center True 3D Perspective Dish Carousel */}
      <motion.div
        style={reduceMotion ? undefined : { y: carouselY }}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-6xl mx-auto w-full my-5 sm:my-6 flex flex-col items-center"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <motion.div
          style={{
            perspective: isMobile ? "900px" : "1200px",
            transformStyle: "preserve-3d",
            rotateX: reduceMotion ? 0 : stageRotateX,
            rotateY: reduceMotion ? 0 : stageRotateY,
          }}
          className="relative w-full max-w-5xl h-64 sm:h-80 md:h-96 flex items-center justify-center"
        >
          {HERO_DISHES.map((dish, idx) => {
            const props3D = getCard3DProps(idx);

            return (
              <motion.div
                key={dish.title}
                onClick={() =>
                  onSelectDishLocation({
                    category: dish.category,
                    dishId: dish.dishId,
                  })
                }
                animate={{
                  x: props3D.x,
                  z: props3D.z,
                  rotateY: props3D.rotateY,
                  scale: props3D.scale,
                  opacity: props3D.opacity,
                }}
                whileHover={
                  idx === activeIndex
                    ? { scale: 1.04, rotateX: 3, y: -6 }
                    : { opacity: Math.min(1, props3D.opacity + 0.18) }
                }
                transition={{
                  type: "spring",
                  stiffness: 140,
                  damping: 22,
                  mass: 0.9,
                }}
                style={{
                  zIndex: props3D.zIndex,
                  transformStyle: "preserve-3d",
                }}
                className={`absolute w-52 sm:w-72 md:w-80 h-64 sm:h-80 md:h-92 rounded-2xl overflow-hidden cursor-pointer bg-[#4A0D10] ${
                  idx === activeIndex
                    ? "shadow-2xl shadow-[#5B1316]/35 ring-2 ring-[#6E171E]"
                    : "shadow-xl ring-1 ring-[#6E171E]/30"
                }`}
              >
                <img
                  src={dish.src}
                  alt={dish.title}
                  draggable={false}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "assets/kathiyawadi-thali-hero.jpg";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A0608]/95 via-[#2A0608]/30 to-transparent flex flex-col justify-end p-3.5 sm:p-5">
                  <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    {dish.tag}
                  </span>
                  <h3 className="text-sm sm:text-lg font-bold text-[#FAF6EE] drop-shadow-md leading-snug">
                    {dish.title}
                  </h3>
                  <p className="text-[11px] sm:text-sm font-semibold text-amber-200">
                    {dish.gujTitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Call to Actions & Scroll Cue */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.35 }}
        className="relative z-10 max-w-2xl mx-auto w-full text-center space-y-4 pb-2"
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 px-2 sm:px-0">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onExploreMenu}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-[#5B1316] via-[#7A1C24] to-[#5B1316] hover:from-[#7A1C24] hover:to-[#8E222B] text-[#FAF6EE] font-extrabold px-5 sm:px-6 py-3 rounded-xl shadow-lg transition-colors cursor-pointer text-xs sm:text-sm"
          >
            <Utensils className="w-4 h-4" />
            <span>Explore Menu (મેનુ જુઓ)</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenCallModal}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-[#F3EADA] border border-[#6E171E]/35 text-[#5B1316] font-bold px-5 sm:px-6 py-3 rounded-xl shadow-md transition-colors cursor-pointer text-xs sm:text-sm"
          >
            <Phone className="w-4 h-4" />
            <span>Call Outlets (શાખાઓ પર સંપર્ક)</span>
          </motion.button>
        </div>

        <div className="pt-1">
          <a
            href="#heritage"
            className="inline-flex flex-col items-center gap-1 text-xs text-[#6E171E]/80 hover:text-[#4A0D10] transition-colors cursor-pointer group"
          >
            <span className="tracking-widest uppercase text-[10px] font-bold">
              SCROLL TO EXPLORE HERITAGE & OUTLETS
            </span>
            <ChevronDown className="w-4 h-4 animate-bounce text-[#6E171E] group-hover:translate-y-1 transition-transform" />
          </a>
        </div>
      </motion.div>

      {/* Seamless page transition blend */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#F3EADA] to-transparent" />
    </section>
  );
};
