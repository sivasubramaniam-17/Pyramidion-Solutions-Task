"use client";

import { motion } from "framer-motion";

function Description() {
  return (
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="text-white/80 max-w-md mt-4 mb-2 
                 text-sm sm:text-base md:text-lg lg:text-lg leading-relaxed"
    >
      Why buy alone when you can unlock unbeatable prices by shopping together?{" "}
      Whether you&apos;re a buyer looking for savings or a seller seeking bulk
      orders, we&lsquo;ve got you covered! TeamCart makes it easy—no MOQ, no
      hassle, just savings!
    </motion.p>
  );
}

export default Description;
