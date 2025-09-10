"use client";

import { Button } from "../ui/button";
import { motion } from "framer-motion";

function CTAButton({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="w-full flex justify-center lg:justify-start"
    >
      <Button
        className="mt-6 rounded-full px-6 sm:px-8 py-4 sm:py-6 
                   bg-white text-[#1B3F8B] font-semibold 
                   shadow-lg hover:shadow-xl transition-all duration-300 
                   w-[90%] sm:w-[70%] md:w-[50%] lg:w-[80%] hover:bg-blue-500 hover:text-white"
        aria-label="Join now"
      >
        {children}
      </Button>
    </motion.div>
  );
}
export default CTAButton;
