import React from "react";
import { LucideIcon } from "lucide-react";

interface FeatureItemProps {
  icon: LucideIcon;
  text: string;
  className?: string;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ icon: Icon, text, className = "" }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <div className="flex-shrink-0">
      <Icon className="w-5 h-5 text-blue-600" />
    </div>
    <span className="text-gray-700 text-sm md:text-base leading-relaxed">{text}</span>
  </div>
);

export default FeatureItem;
