import { ReactNode, FC } from "react";

interface BenefitCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  delay?: number; 
}

const BenefitCard: FC<BenefitCardProps> = ({ icon, title, description, delay = 0 }) => (
  <div
    className="group p-6 bg-white rounded-2xl border border-gray-100 hover:border-blue-200 transition-all duration-500 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
    style={{
      animationDelay: `${delay}ms`,
      animation: "fadeInUp 0.8s ease-out forwards",
    }}
  >
    <div className="flex flex-col items-start space-y-4">
      {icon}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  </div>
);

export default BenefitCard;
