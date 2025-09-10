"use client";
import { FC } from "react";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut", delay },
  }),
};

const Footer: FC = () => {
  return (
    <footer className="w-full bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]" id="contact">
      <div className="max-w-7xl  mx-auto  lg:max-w-8xl lg:mx-[50px] px-4 sm:px-6 lg:px-8 py-10">
 
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
    
          <motion.div
            className="flex flex-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={sectionVariants}
          >
            <div className="flex items-start gap-3">
              <Image
                src="/logo.png"
                alt="TeamCart Logo"
                width={50}
                height={50}
                className="object-contain"
              />
              <div>
                <h3 className="text-base font-semibold text-gray-900">
                  TeamCart
                </h3>
                <p className="text-xs text-gray-500 -mt-1">
                  Share the cart, split the cost
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm sm:text-sm text-gray-600 leading-relaxed max-w-full">
              TeamCart is on a mission to revolutionize group buying by
              eliminating MOQ barriers, empowering buyers with wholesale prices,
              and enabling sellers to achieve bulk sales effortlessly. We
              connect communities to shop smarter, ensuring affordability,
              accessibility, and efficiency in every purchase.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.1}
            variants={sectionVariants}
          >
            <h4 className="text-sm font-semibold text-gray-900 mb-3">
              Important Links
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/about" className="hover:text-blue-600 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/sellers" className="hover:text-blue-600 transition">
                  For Sellers
                </Link>
              </li>
              <li>
                <Link href="/buyers" className="hover:text-blue-600 transition">
                  For Buyers
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-blue-600 transition">
                  How it Works
                </Link>
              </li>
            </ul>
          </motion.div>

       
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.2}
            variants={sectionVariants}
          >
            <h4 className="text-sm font-semibold text-gray-900 mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/faqs" className="hover:text-blue-600 transition">
                  FAQ&apos;s
                </Link>
              </li>
              <li>
                <Link href="/invite" className="hover:text-blue-600 transition">
                  Invite &amp; Earn
                </Link>
              </li>
              <li>
                <Link href="/join" className="hover:text-blue-600 transition">
                  Join
                </Link>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.3}
            variants={sectionVariants}
          >
            <h4 className="text-sm font-semibold text-gray-900 mb-3">
              Contact Us
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <span className="block">+91 999 419 4649</span>
              </li>
              <li>
                <span className="block">Contact@teamcart.in</span>
              </li>
            </ul>
          </motion.div>
        </div>

        
        <div className="border-t border-gray-200 pt-6">
          <motion.div
            className="text-center text-xs sm:text-sm text-gray-500"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Copyright © {new Date().getFullYear()} TeamCart
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-6 mt-4 text-sm sm:text-base font-medium text-gray-900"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <Link href="/privacy-policy" className="hover:text-blue-600">
              Privacy Policy
            </Link>
            <Link href="/shipping-refund" className="hover:text-blue-600">
              Shipping &amp; Refund Policy
            </Link>
            <Link href="/trust-security" className="hover:text-blue-600">
              Trust &amp; Security Policy
            </Link>
            <Link href="/terms" className="hover:text-blue-600">
              Terms &amp; Conditions
            </Link>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
