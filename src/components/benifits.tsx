import React, { FC, ReactNode } from "react";

import SectionHeader from "./benifits/sectionheader";
import BenefitCard from "./benifits/benifitscard";

interface Benefit {
  icon: ReactNode;
  title: string;
  description: string;
  delay?: number;
}

interface BenefitsForBuyersProps {
  title: string;
  benefits: Benefit[];
  id:string;
}

const BenefitsForBuyers: FC<BenefitsForBuyersProps> = ({ benefits, title,id }) => {
  return (
    <>
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes progressGrow {
          from {
            width: 0%;
          }
          to {
            width: 25%;
          }
        }

        @keyframes headerSlide {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-header {
          animation: headerSlide 0.6s ease-out forwards;
        }
      `}</style>

      <div className="w-full max-w-8xl mx-auto p-6 bg-gray-50" id={id}>
   
        <div className="mb-8 animate-header">
          <SectionHeader title={title} />
        </div>

   
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 max-w-[1400px] mx-auto">
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
              delay={benefit.delay}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default BenefitsForBuyers;
