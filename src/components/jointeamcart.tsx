"use client";
import { FC } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const JoinTeamcart: FC = () => {
  return (
    <section className="w-full px-4 md:px-8 lg:px-16 py-8 bg-white py-16" id="invite">
      <motion.div
        className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white flex flex-col md:flex-row items-center justify-between overflow-hidden shadow-lg"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
     
        <div className="flex-1 p-6 md:p-10">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-3 leading-snug">
            Join Teamcart – Shop Smarter, Sell Faster!
          </h2>
          <p className="text-sm md:text-base text-blue-100 mb-6 max-w-lg">
            Be part of the group buying revolution! Join Teamcart today as an
            early buyer or seller and unlock exclusive benefits. Don’t miss out
            on pre-launch deals and zero-commission seller offers!
          </p>
          <motion.button
            className="bg-white text-blue-600 px-6 py-3 rounded-full font-medium text-sm md:text-base shadow hover:shadow-md transition w-[50%]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Join Now
          </motion.button>
        </div>

  
        <div className="flex-1 relative flex justify-center items-center p-6">
           <motion.div
            className="absolute bottom-8 left-4 md:left-10 lg:left-0"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <Image
              src="/arrow.png"
              alt="Arrow Decoration"
              width={200}
              height={200}
              className="object-contain"
            />
          </motion.div>
         
          <div className="relative w-74 h-40 md:w-92 md:h-52 lg:w-100 lg:h-70 top-15">
            <Image
              src="/joincart.png"
              alt="Join Teamcart Illustration"
              fill
              className="object-contain"
              priority
            />
          </div>

      
        </div>
      </motion.div>
    </section>
  );
};

export default JoinTeamcart;
