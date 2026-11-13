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
          ? 'bg-gradient-to-br from-amber-500 to-amber-600 text-slate-900 shadow-amber-500/20' 
          : 'bg-gradient-to-br from-[#0B192C] to-[#1E3E62] text-amber-400 shadow-slate-900/10 border border-slate-700/30'
      }`}>
        <span className="font-extrabold text-sm sm:text-base font-serif">L</span>
        <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-amber-500 rounded-full border-2 border-white" />
      </div>
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-black tracking-tight uppercase ${titleSizes[size]} ${
            isLight ? 'text-white' : 'text-[#0B192C]'
          }`}>
            LOUZADA
          </span>
          <span className={`font-semibold tracking-wider text-xs px-1.5 py-0.5 rounded ${
            isLight ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-100 text-amber-700'
          }`}>
            UNIFORMES
          </span>
        </div>
        {showTagline && (
          <span className={`text-[10px] tracking-wide uppercase font-medium mt-1 ${
            isLight ? 'text-slate-400' : 'text-slate-500'
          }`}>
            Roupas Profissionais & Corporativas
          </span>
        )}
      </div>
    </div>
  );
};
