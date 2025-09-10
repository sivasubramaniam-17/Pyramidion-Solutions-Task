"use client";

import { motion } from "framer-motion";

function RatingBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1.1, ease: "easeOut" }}
      className="mt-4 flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left"
    >
 
      <div className="flex -space-x-1" aria-hidden>
        <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/90" />
        <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/80" />
        <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/70" />
      </div>


      <div className="text-yellow-500 text-sm sm:text-base leading-snug">
        ★★★★★{" "}
        <br className="sm:hidden" />
        <span className="ml-0 sm:ml-2 text-white text-xs sm:text-sm md:text-base">
          Over 1000+ people joined
        </span>
      </div>
    </motion.div>
  );
}

export default RatingBadge;
