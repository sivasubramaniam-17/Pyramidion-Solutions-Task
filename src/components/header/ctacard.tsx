"use client";

import Image from "next/image";
import { motion } from "framer-motion";

function CTACardIllustration() {
  return (
    <div className="relative w-full h-[460px] md:h-[500px]">
    
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/headerimage.png"
          alt="TeamCart illustration"
          fill
          sizes="(max-width: 768px) 80vw, 40vw"
          priority
          style={{ objectFit: "contain" }}
        />
      </motion.div>

     
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        className="absolute left-10 md:left-22 lg:left-56 z-10"
      >
        <Image
          src="/headercard.png"
          alt="Card"
          width={180}
          height={180}
          className="object-contain"
        />
      </motion.div>
    </div>
  );
}

export default CTACardIllustration;
