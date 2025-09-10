"use client";
import { FC } from "react";
import { motion, Variants } from "framer-motion";

interface Testimonial {
  id: number;
  name: string;
  location: string;
  title: string;
  content: string;
  avatar: string;
  badge?: string;
}


const Card: FC<Testimonial> = ({ name, location, title, content, avatar, badge }) => (
  <div className="flex flex-col h-full">
 
    <div className="flex items-center mb-3">
      <img src={avatar} alt={name} className="w-10 h-10 rounded-full object-cover" />
      <div className="ml-3">
        <p className="font-semibold text-gray-800">{name}</p>
        <p className="text-xs text-gray-500">{location}</p>
      </div>
      {badge && <span className="ml-auto text-lg">{badge}</span>}
    </div>

  
    <h3 className="font-semibold text-sm md:text-base text-gray-900 mb-2">{title}</h3>

 
    <p className="text-sm md:text-base text-gray-600 leading-relaxed">{content}</p>
  </div>
);

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Rohit P.",
    location: "Mumbai",
    title: "Finally! Wholesale Prices For Everyone!",
    content:
      "I've always wanted access to wholesale prices without being forced to buy in bulk. Teamcart is the solution I’ve been waiting for—I can’t wait to start saving!",
    avatar: "/review1.png",
  },
  {
    id: 2,
    name: "Anita S.",
    location: "Delhi",
    title: "Group Buying Made So Easy!",
    content:
      "I never thought I could get wholesale prices without stocking up huge quantities. Teamcart made bulk savings simple and stress-free.",
    avatar: "/review2.png",
  },
  {
    id: 3,
    name: "Karan M.",
    location: "Pune",
    title: "Group Buying Made So Easy!",
    content:
      "Teamcart has completely changed how I shop for my business. I finally access wholesale prices without overstocking. Group buying is effortless and the savings are incredible. This is exactly the platform small businesses like mine have been waiting for.",
    avatar: "/review3.png",
  },
  {
    id: 4,
    name: "Rahul D.",
    location: "Bengaluru",
    title: "Zero Commission Was a Game Changer!",
    content:
      "Joining early gave me three months of zero commission and great visibility. Perfect for boosting my sales without extra costs.",
    avatar: "/review4.png",
    badge: "🔥",
  },
  {
    id: 5,
    name: "Priya L.",
    location: "Chennai",
    title: "Sold My Stock Faster Than Ever!",
    content:
      "Listing my products on Teamcart connected me with buyers instantly. I sold my first bulk order within a week!",
    avatar: "/review5.png",
    badge: "⭐",
  },
];


const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: "easeOut" },
  }),
};

const Testimonials: FC = () => {
  return (
    <section className="w-full px-4 sm:px-6 md:px-12 lg:px-20 py-16 bg-white">
 
      <motion.div
        className="inline-flex items-center justify-center px-4 py-4 sm:px-6 sm:py-6 md:px-8 md:py-6 bg-gray-50 border border-gray-200 rounded-full w-full sm:w-[60%] md:w-[40%] lg:w-[25%] mx-auto mb-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <span className="text-base sm:text-lg md:text-xl font-medium text-gray-700 text-center">
          Why People Are{" "}
          <span className="text-blue-600 font-semibold italic font-bold">Excited</span>
        </span>
      </motion.div>


      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[minmax(200px,auto)] gap-6">
        {testimonials.map((testimonial, index) => {
          let colSpan = "col-span-1";
          let rowSpan = "row-span-1";

          if (testimonial.id === 1) colSpan = "md:col-span-2";
          if (testimonial.id === 3) rowSpan = "md:row-span-2";
          if (testimonial.id === 5) colSpan = "md:col-span-2";

          return (
            <motion.div
              key={testimonial.id}
              className={`bg-white rounded-xl p-6 shadow-sm border border-gray-100 ${colSpan} ${rowSpan}`}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={index}
              whileHover={{ scale: 1.03, boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}
              transition={{ type: "spring", stiffness: 100, damping: 10 }}
            >
              <Card {...testimonial} />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Testimonials;
