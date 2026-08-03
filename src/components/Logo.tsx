import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-9 h-9", size = 200 }) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox={`0 0 ${size} ${size}`} 
      className={className}
      aria-label="Comfort Business Hub Logo"
    >
      {/* Background Container with Cyan/Teal Brand Color */}
      <rect width={size} height={size} rx={size * 0.22} fill="#0d7367" />
      
      {/* Outer White "C" Arc */}
      <path 
        d={`M ${size * 0.65},${size * 0.28} A ${size * 0.27},${size * 0.27} 0 1,0 ${size * 0.65},${size * 0.72}`} 
        fill="none" 
        stroke="#ffffff" 
        strokeWidth={size * 0.08} 
        strokeLinecap="round" 
      />
      
      {/* Node Dots on C Arc Ends */}
      <circle cx={size * 0.65} cy={size * 0.28} r={size * 0.045} fill="#ffffff" />
      <circle cx={size * 0.65} cy={size * 0.72} r={size * 0.045} fill="#ffffff" />
      
      {/* Center White Dot */}
      <circle cx={size * 0.5} cy={size * 0.5} r={size * 0.08} fill="#ffffff" />
      
      {/* Orange Accent Circle on Right */}
      <circle cx={size * 0.76} cy={size * 0.5} r={size * 0.095} fill="#f59e0b" />
    </svg>
  );
};
