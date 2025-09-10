import { FC, ReactNode } from "react";

interface IconWrapperProps {
  children: ReactNode;
  className?: string;
}

const IconWrapper: FC<IconWrapperProps> = ({ children, className = "" }) => (
  <div
    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 ${className}`}
  >
    {children}
  </div>
);

export default IconWrapper;
