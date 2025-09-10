"use client";

import React, { useEffect, useState, FC } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

type StepItem = {
  id: string | number;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt?: string;
};

type Props = {
  items: StepItem[];
  autoplayMs?: number;
  title: string; 
};

const HowToGetStartedCarousel: FC<Props> = ({ items, autoplayMs = 4000, title }) => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % items.length);
  const prev = () => setIndex((prev) => (prev - 1 + items.length) % items.length);

  useEffect(() => {
    if (!autoplayMs) return;
    const id = setInterval(next, autoplayMs);
    return () => clearInterval(id);
  }, [autoplayMs]);

  return (
    <section className="relative w-full bg-[#2E7CF5] py-12 overflow-hidden" id="how">
 
      <div className="absolute inset-0 [background-size:16px_16px] [background-image:radial-gradient(rgba(255,255,255,0.25)_1px,transparent_1px)]"></div>

      <div className="relative mx-auto max-w-7xl px-4">
   
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center rounded-full bg-white px-4 py-1 text-sm font-medium text-[#2E7CF5]">
            How to <span className="ml-1 italic font-semibold">Get Started</span>
          </span>
          <button className="hidden sm:flex items-center gap-1 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#2E7CF5] shadow hover:bg-gray-100">
            Join as {title} <ArrowUpRight className="size-4" />
          </button>
        </div>

        
        <div className="relative mt-10 flex items-center justify-center">
    
          <div className="absolute -bottom-14 right-6 flex gap-3 z-10">
            <button
              onClick={prev}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#2E7CF5] shadow hover:bg-gray-100"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={next}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#2E7CF5] shadow hover:bg-gray-100"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          <div className="relative w-[360px] h-[460px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={items[index].id}
                className="absolute inset-0 bg-white rounded-3xl shadow-lg flex flex-col justify-between"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <div className="p-6">
                  <div className="relative h-[290px] w-full overflow-hidden rounded-xl bg-slate-50">
                    <Image
                      src={items[index].imageSrc}
                      alt={items[index].imageAlt || items[index].title}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
                <div className="px-6 pb-8">
                  <h3 className="text-lg font-bold text-gray-900 leading-snug">
                    {items[index].title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                    {items[index].subtitle}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {items.map((_, i) => (
            <span
              key={i}
              className={`h-2 w-2 rounded-full ${i === index ? "bg-white" : "bg-white/40"}`}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowToGetStartedCarousel;


export const DemoHowTo: FC<{ items: StepItem[]; title: string }> = ({ items, title }) => {
  return <HowToGetStartedCarousel items={items} autoplayMs={4000} title={title} />;
};
