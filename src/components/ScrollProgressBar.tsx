import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Top scroll progress bar with smooth spring physics in royal Maroon & Gold.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#5B1316] via-[#D97706] to-[#7A1C24] origin-left z-50 pointer-events-none shadow-sm"
    />
  );
};
