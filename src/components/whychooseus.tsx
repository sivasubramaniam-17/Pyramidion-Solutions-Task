"use client";

import React from "react";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import FeatureItem from "./featureitem";

const WhyChooseUs = () => {
  return (
    <div className="bg-white min-h-screen px-6 md:px-12 lg:px-24 py-16" id="about">
      <div className="max-w-7xl mx-auto">
   
        <div className="mt-12 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-sm border border-blue-100 mb-8 text-lg md:text-xl"
          >
            <span className="text-gray-700 font-medium">Why</span>
            <span className="text-blue-600 font-medium italic">Choose</span>
            <span className="text-gray-700 font-medium">us?</span>
          </motion.div>
        </div>

      
        <div className="grid lg:grid-cols-2 gap-12 items-center">
     
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
              Tired of high MOQs, limited discounts, or slow-moving stock?
            </h1>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Teamcart simplifies wholesale by connecting multiple buyers
              into one powerful group purchase, benefiting both sides:
            </p>

          
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">For Buyers</h3>
              <FeatureItem
                icon={CheckCircle}
                text="Access bulk pricing without buying in bulk alone"
              />
              <FeatureItem
                icon={CheckCircle}
                text="Lower risk and enjoy better deals every time"
              />
            </div>

           
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">For Sellers</h3>
              <FeatureItem
                icon={CheckCircle}
                text="Receive larger orders without chasing small buyers"
              />
              <FeatureItem
                icon={CheckCircle}
                text="Move inventory faster and increase profitability"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <Image
              src="/aboutusimage.png"
              alt="why choose us"
              width={600}
              height={600}
              className="object-contain max-w-full h-auto"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
