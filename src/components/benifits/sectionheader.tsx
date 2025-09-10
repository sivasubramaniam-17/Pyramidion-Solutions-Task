import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  className?: string;
  animationSpeed?: 'slow' | 'normal' | 'fast'; 
}

const speedMap = {
  slow: 1.2,
  normal: 0.6,
  fast: 0.3,
};

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  className = '',
  animationSpeed = 'normal',
}) => {
  return (
    <motion.div
      className={`inline-flex items-center justify-center px-4 py-4 sm:px-6 sm:py-6 md:px-8 md:py-6 bg-gray-50 border border-gray-200 rounded-full w-full sm:w-[60%] md:w-[40%] lg:w-[25%] mx-auto ${className}`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: speedMap[animationSpeed], ease: 'easeOut' }}
    >
      <span className="text-base sm:text-lg md:text-xl font-medium text-gray-700 text-center">
        Benefits For{' '}
        <span className="text-blue-600 font-semibold italic font-bold">{title}</span>
      </span>
    </motion.div>
  );
};

export default SectionHeader;
