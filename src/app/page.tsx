"use client";
import React from "react";

import Countdown from "@/components/header/countdown";
import NavBar from "@/components/header/navbar";
import Header from "@/components/header";
import WhyChooseUs from "@/components/whychooseus";
import BenefitsForBuyers from "@/components/benifits";
import { DemoHowTo } from "@/components/carousel";
import IconWrapper from "@/components/benifits/iconwrapper";
import { Award, BarChart3, DollarSign, Eye, Gift, Headphones, Heart, Megaphone, Percent, Rocket, Star, Target, TrendingUp, Users, Zap } from "lucide-react";

import Testimonials from "@/components/testmonials";
import JoinTeamcart from "@/components/jointeamcart";
import Footer from "@/components/footer";


const BACKGROUND_GRADIENT = "linear-gradient(180deg,#2B7BFF 0%,#2A66E6 100%)";

type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

type StepItem = {
  id: string | number;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt?: string;
};

  const BenefitsBuyers = [
    {
      icon: (
        <IconWrapper className="bg-blue-50 text-blue-600">
          <Star className="w-6 h-6" />
        </IconWrapper>
      ),
      title: "Exclusive Early Bird Discounts",
      description: "Get special discounts on group purchases before the platform officially launches",
      delay: 100
    },
    {
      icon: (
        <IconWrapper className="bg-blue-50 text-blue-600">
          <Users className="w-6 h-6" />
        </IconWrapper>
      ),
      title: "Priority Access to Group Buys",
      description: "Be among the first to participate in trending group deals and unlock the best prices",
      delay: 200
    },
    {
      icon: (
        <IconWrapper className="bg-blue-50 text-blue-600">
          <DollarSign className="w-6 h-6" />
        </IconWrapper>
      ),
      title: "Zero Joining Fees",
      description: "Enjoy early access to features without any membership or sign-up fees",
      delay: 300
    },
    {
      icon: (
        <IconWrapper className="bg-blue-50 text-blue-600">
          <Gift className="w-6 h-6" />
        </IconWrapper>
      ),
      title: "Cashback & Rewards",
      description: "Earn exclusive cashback or loyalty points for being an early adopter",
      delay: 400
    },
    {
      icon: (
        <IconWrapper className="bg-blue-50 text-blue-600">
          <Zap className="w-6 h-6" />
        </IconWrapper>
      ),
      title: "Early Access to Limited Stock Deals",
      description: "Secure high-demand products at the lowest prices before the general public",
      delay: 500
    },
    {
      icon: (
        <IconWrapper className="bg-blue-50 text-blue-600">
          <Award className="w-6 h-6" />
        </IconWrapper>
      ),
      title: "Special Referral Bonuses",
      description: "Get additional rewards for expanding the buyer community",
      delay: 600
    },
    {
      icon: (
        <IconWrapper className="bg-blue-50 text-blue-600">
          <Heart className="w-6 h-6" />
        </IconWrapper>
      ),
      title: "Personalized Support",
      description: "Enjoy priority customer support to ensure smooth transactions and group purchases assistance",
      delay: 700
    },
    {
      icon: (
        <IconWrapper className="bg-blue-50 text-blue-600">
          <TrendingUp className="w-6 h-6" />
        </IconWrapper>
      ),
      title: "Be a Part of Something Big",
      description: "Contribute to shaping a unique collective buying experience with enhanced bargaining power and exclusive deals",
      delay: 800
    }
  ];

  const BenefitsSellers = [
  {
    icon: (
      <IconWrapper className="bg-blue-50 text-blue-600">
        <Percent className="w-6 h-6" />
      </IconWrapper>
    ),
    title: "Zero Commission for Early Sellers",
    description: "Envy is committed to five priorities for early registrations with zero transaction fees",
    delay: 100
  },
  {
    icon: (
      <IconWrapper className="bg-blue-50 text-blue-600">
        <BarChart3 className="w-6 h-6" />
      </IconWrapper>
    ),
    title: "Lower Competition, Higher Sales",
    description: "With fewer sellers before launch, you get better exposure and faster connections with buyers",
    delay: 200
  },
  {
    icon: (
      <IconWrapper className="bg-blue-50 text-blue-600">
        <Headphones className="w-6 h-6" />
      </IconWrapper>
    ),
    title: "Exclusive Seller Onboarding Support",
    description: "Our personalized salesforce provides dedicated support to help you set up and optimize your store",
    delay: 300
  },
  {
    icon: (
      <IconWrapper className="bg-blue-50 text-blue-600">
        <Megaphone className="w-6 h-6" />
      </IconWrapper>
    ),
    title: "Exclusive Marketing & Promotions",
    description: "Benefit from pre-launch marketing campaigns that showcase early sellers to targeted audiences",
    delay: 400
  },
  {
    icon: (
      <IconWrapper className="bg-blue-50 text-blue-600">
        <Target className="w-6 h-6" />
      </IconWrapper>
    ),
    title: "Early Access to High-Intent Buyers",
    description: "Connect with highly motivated buyers actively seeking group purchase deals and bulk orders",
    delay: 500
  },
  {
    icon: (
      <IconWrapper className="bg-blue-50 text-blue-600">
        <Award className="w-6 h-6" />
      </IconWrapper>
    ),
    title: "Early Bird Seller Incentives",
    description: "Receive special rewards, bonuses, or advertising credits for being an early partner",
    delay: 600
  },
  {
    icon: (
      <IconWrapper className="bg-blue-50 text-blue-600">
        <Eye className="w-6 h-6" />
      </IconWrapper>
    ),
    title: "Priority Listing & Visibility",
    description: "Get featured in top search results and promotional placements to increase your visibility",
    delay: 700
  },
  {
    icon: (
      <IconWrapper className="bg-blue-50 text-blue-600">
        <Rocket className="w-6 h-6" />
      </IconWrapper>
    ),
    title: "First-Mover Advantage",
    description: "Establish your brand presence before competitors join, giving you a strong head start",
    delay: 800
  }
];

  const itemsforbuyers: StepItem[] = [
    {
      id: 1,
      title: "Create Your Account Now and Be Ready for Launch",
      subtitle: "Create your account now and be ready for launch.",
      imageSrc: "/carousel1.png",
    },
    {
      id: 2,
      title: "Verify Your Profile to Unlock Early-Bird Discounts",
      subtitle: "Complete quick verification to access special offers.",
      imageSrc: "/carousel2.png",
    },
    {
      id: 3,
      title: "Explore Upcoming Buys and Trend Deals",
      subtitle: "Stay updated on hot-trending deals.",
      imageSrc: "/carousel1.png",
    },
  ];

  const itemsForSellers: StepItem[] = [
  {
    id: 1,
    title: "Register Your Seller Account Early for Maximum Benefits",
    subtitle: "Join as an early seller to access exclusive perks and advantages",
    imageSrc: "/carousel1.png",
  },
  {
    id: 2,
    title: "List Your Products and Prepare Exciting Bulk Deals",
    subtitle: "Set up your product catalog with special bulk pricing for group purchases",
    imageSrc: "/carousel2.png",
  },
  {
    id: 3,
    title: "Get Ready for Platform Launch with Special Early Access",
    subtitle: "Prepare your store for the official launch with our onboarding support",
    imageSrc: "/carousel1.png",
  },
];

export default function Home() {
  return (
    <section
      aria-label="Hero"
      className="relative overflow-hidden"
      style={{ background: BACKGROUND_GRADIENT }}
    >
      <NavBar />
      <Header />

      <Countdown />
      <WhyChooseUs />
      <BenefitsForBuyers benefits={BenefitsBuyers} title="Buyers" id="buyers" />
      <DemoHowTo items={itemsforbuyers} title="Buyers"/>
      <BenefitsForBuyers benefits={BenefitsSellers} title="Sellers" id="sellers"/>
      <DemoHowTo items={itemsForSellers} title="Sellers"/>
      <Testimonials/>
      <JoinTeamcart/>
      <Footer/>

      {/* JSON-LD structured data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "TeamCart - Group Buying",
            description:
              "Group buying platform - unlock unbeatable prices by shopping together.",
            publisher: { "@type": "Organization", name: "TeamCart" },
          }),
        }}
      />

      <style jsx>{`
        /* Minimal CSS-in-file for pixel nudges */
        section h1 em {
          font-style: italic;
          font-family: Georgia, "Times New Roman", serif;
        }
      `}</style>
    </section>
  );
}
