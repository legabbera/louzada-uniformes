import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ 
  variant = 'dark', 
  size = 'md',
  showTagline = false 
}) => {
  const isLight = variant === 'light';
  
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  const titleSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className="flex items-center gap-3 select-none">
      <div className={`relative flex items-center justify-center rounded-xl font-bold tracking-wider shadow-sm transition-transform hover:scale-105 ${
        iconSizes[size]
      } ${
        isLight 
          ? 'bg-gradient-to-br from-[#A33239] to-[#722227] text-white shadow-[#A33239]/30 border border-white/15' 
          : 'bg-gradient-to-br from-[#A33239] to-[#722227] text-white shadow-[#A33239]/20 border border-[#A33239]/20'
      }`}>
        <span className="font-extrabold text-sm sm:text-base font-serif">L</span>
        <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-[#0B192C] rounded-full border-2 border-white" />
      </div>
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-black tracking-tight uppercase ${titleSizes[size]} ${
            isLight ? 'text-white' : 'text-[#0B192C]'
          }`}>
            LOUZADA
          </span>
          <span className={`font-bold tracking-wider text-xs px-1.5 py-0.5 rounded ${
            isLight ? 'bg-[#A33239]/35 text-[#FCE7E8] border border-[#A33239]/50' : 'bg-[#FDF2F3] text-[#A33239] border border-[#F8D0D3]'
          }`}>
            UNIFORMES
          </span>
        </div>
        {showTagline && (
          <span className={`text-[10px] tracking-wide uppercase font-medium mt-1 ${
            isLight ? 'text-slate-400' : 'text-slate-500'
          }`}>
            Alta Gastronomia & Hotelaria
          </span>
        )}
      </div>
    </div>
  );
};
