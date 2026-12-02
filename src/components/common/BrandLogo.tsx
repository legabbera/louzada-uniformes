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
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
  };

  const titleSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className="flex items-center gap-3 select-none">
      <div className={`relative flex items-center justify-center rounded-full overflow-hidden shrink-0 shadow-sm transition-transform hover:scale-105 ${
        iconSizes[size]
      } ${
        isLight 
          ? 'ring-2 ring-white/25 bg-white/5' 
          : 'ring-2 ring-[#A33239]/20 bg-white'
      }`}>
        <img
          src="/logo-louzada.png"
          alt="Logo Louzada Uniformes"
          className="w-full h-full object-contain"
        />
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
