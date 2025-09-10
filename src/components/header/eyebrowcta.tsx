"use client";

import { motion } from "framer-motion";

function EyebrowCTA() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="mb-5 inline-block bg-white/10 text-white rounded-full px-6 py-3 font-medium text-center
                 w-[60%] sm:w-[80%] md:w-[60%] lg:w-[50%] xl:w-[60%]
                 text-base sm:text-lg md:text-xl lg:text-2xl"
    >
      Join TeamCart
    </motion.div>
  );
}

export default EyebrowCTA;
