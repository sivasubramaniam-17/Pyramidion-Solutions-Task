"use client";

import { motion } from "framer-motion";

function Heading() {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-white/95 max-w-3xl mb-10 px-4 text-center md:text-left"
    >
      <span className="block text-4xl sm:text-5xl md:text-5xl font-extrabold leading-tight">
        The{" "}
        <em className="font-serif italic text-blue-200">Future</em> of
      </span>
      <span className="block text-4xl sm:text-5xl md:text-5xl font-extrabold">
        Group Buying!
      </span>
    </motion.h1>
  );
}

export default Heading;
