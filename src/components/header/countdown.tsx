"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown() {
  const compute = (to: string): CountdownState => {
    const diff = Math.max(0, new Date(to).getTime() - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds };
  };

  const targetDate = useMemo(() => {
    const d = new Date(Date.now() + 1000 * 60 * 60 * 48 + 1000 * 16); // ~2 days
    return d.toISOString();
  }, []);

  const [timeLeft, setTimeLeft] = useState<CountdownState>(() => compute(targetDate));

  useEffect(() => {
    const t = setInterval(() => setTimeLeft(compute(targetDate)), 1000);
    return () => clearInterval(t);
  }, [targetDate]);

  const timeBox = (value: number, label: string, key: string) => (
    <div className="text-center min-w-[50px]">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={`${key}-${value}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-2xl md:text-3xl font-bold text-black font-mono"
        >
          {String(value).padStart(2, "0")}
        </motion.div>
      </AnimatePresence>
      <div className="text-xs md:text-sm text-slate-500 mt-1">{label}</div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <Card className="mt-8 bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-slate-200 max-w-[1200px] mx-auto relative top-16 shadow-lg">
        <CardContent className="flex flex-col md:flex-row items-center justify-between gap-6 p-6">
    
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-center md:text-left"
          >
            <p className="text-lg md:text-2xl font-semibold text-black leading-snug">
              Early Bird Offer <br /> – Ends Soon!
            </p>
          </motion.div>

          <div className="relative w-full md:w-auto">
          
            <span className="absolute -top-3 left-3 bg-[#2072FF] text-white text-xs px-2 py-0.5 rounded-sm font-medium shadow-md">
              Time Left
            </span>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="flex items-center justify-center gap-4 border border-slate-200 rounded-xl px-4 md:px-6 py-3 md:py-4 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
            >
              {timeBox(timeLeft.days, "Days", "days")}
              <span className="text-2xl font-bold text-slate-400">:</span>
              {timeBox(timeLeft.hours, "Hours", "hours")}
              <span className="text-2xl font-bold text-slate-400">:</span>
              {timeBox(timeLeft.minutes, "Minutes", "minutes")}
              <span className="text-2xl font-bold text-slate-400">:</span>
              {timeBox(timeLeft.seconds, "Seconds", "seconds")}
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
