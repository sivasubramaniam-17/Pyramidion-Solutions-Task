"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/button";
import Logo from "./logo";
import { Easing } from "framer-motion";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const ease: Easing = [0.42, 0, 0.58, 1];
const menuVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.35, ease },
  },
};

  return (
    <header className="w-full">
      <nav
        className="flex items-center justify-between py-4 px-6 max-w-[1250px] xs:max-w-[400px] mx-auto bg-white rounded-[50px] mt-5 shadow-sm"
        aria-label="Main navigation"
      >
  
        <Logo />

    
        <ul className="hidden md:flex gap-6 items-center text-dark text-sm">
          <li>
            <a href="#buyers" className="underline-offset-4 hover:text-blue-600 transition">
              For Buyers
            </a>
          </li>
          <li>
            <a href="#sellers" className="hover:text-blue-600 transition">
              For Sellers
            </a>
          </li>
          <li>
            <a href="#how" className="hover:text-blue-600 transition">
              How it Works
            </a>
          </li>
          <li>
            <a href="#invite" className="hover:text-blue-600 transition">
              Invite & Earn
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-blue-600 transition">
              About us
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-blue-600 transition">
              Contact us
            </a>
          </li>
        </ul>

  
        <Button
          asChild
          className="hidden md:inline-flex bg-blue-500 rounded-[10px] hover:scale-105 transition-transform hover:bg-blue-400"
        >
          <a
            href="#join"
            className="px-4 py-2 bg-blue-400 text-[#1B3F8B] rounded-full shadow-sm"
          >
            Join Now
          </a>
        </Button>

 
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
            className="md:hidden max-w-[1250px] mx-auto mt-2 bg-white rounded-2xl shadow-lg px-6 py-6"
          >
            <ul className="flex flex-col gap-5 text-dark text-sm">
              <li>
                <a href="#buyers" onClick={() => setIsOpen(false)} className="hover:text-blue-600 transition">
                  For Buyers
                </a>
              </li>
              <li>
                <a href="#sellers" onClick={() => setIsOpen(false)} className="hover:text-blue-600 transition">
                  For Sellers
                </a>
              </li>
              <li>
                <a href="#how" onClick={() => setIsOpen(false)} className="hover:text-blue-600 transition">
                  How it Works
                </a>
              </li>
              <li>
                <a href="#invite" onClick={() => setIsOpen(false)} className="hover:text-blue-600 transition">
                  Invite & Earn
                </a>
              </li>
              <li>
                <a href="#about" onClick={() => setIsOpen(false)} className="hover:text-blue-600 transition">
                  About us
                </a>
              </li>
              <li>
                <a href="#contact" onClick={() => setIsOpen(false)} className="hover:text-blue-600 transition">
                  Contact us
                </a>
              </li>
            </ul>

   
            <div className="mt-6">
              <Button
                asChild
                className="w-full bg-blue-500 rounded-[10px] hover:scale-105 transition-transform"
              >
                <a
                  href="#join"
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-2 bg-blue-400 text-[#1B3F8B] rounded-full shadow-sm text-center"
                >
                  Join Now
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default NavBar;
