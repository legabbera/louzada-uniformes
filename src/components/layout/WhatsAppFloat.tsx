import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { store } from '../../services/store';

export const WhatsAppFloat: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);
  const company = store.getCompanySettings();

  const cleanPhone = company.whatsapp.replace(/\D/g, '');
  const url = `https://wa.me/55${cleanPhone}?text=${encodeURIComponent(
    'Olá! Vim pelo site da Louzada Uniformes e gostaria de solicitar um orçamento para a minha empresa.'
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Interactive Speech Bubble */}
      {showTooltip && (
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-3.5 max-w-xs animate-in fade-in slide-in-from-bottom-2 duration-300 relative text-left">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 p-0.5"
            aria-label="Fechar"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-xs font-bold text-slate-800">Equipe Louzada Online</span>
          </div>
          <p className="text-xs text-slate-600 leading-snug">
            Precisa de orçamento rápido ou tirar dúvidas sobre tecidos e tamanhos? Converse conosco!
          </p>
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all transform hover:scale-105 active:scale-95"
        aria-label="Conversar no WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white" />
        <span className="hidden sm:inline font-semibold">Falar no WhatsApp</span>
      </a>
    </div>
  );
};
