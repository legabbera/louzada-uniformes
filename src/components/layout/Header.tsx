import React, { useState } from 'react';
import { BrandLogo } from '../common/BrandLogo';
import { MessageCircle, Menu, X, ArrowRight, ShieldCheck, ChevronDown, PhoneCall } from 'lucide-react';
import { store } from '../../services/store';

interface HeaderProps {
  onOpenQuoteModal: (initialProduct?: any) => void;
  onNavigate: (path: string) => void;
  activePath?: string;
}

export const Header: React.FC<HeaderProps> = ({ onOpenQuoteModal, onNavigate, activePath = '/' }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [segmentsDropdown, setSegmentsDropdown] = useState(false);
  const companySettings = store.getCompanySettings();
  const sectors = store.getSectors();

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    setSegmentsDropdown(false);
    onNavigate(path);
  };

  const navLinks = [
    { label: 'Início', path: '/' },
    { label: 'Catálogo Digital', path: '/catalogo' },
    { label: 'Diferenciais', path: '/#diferenciais' },
    { label: 'Empresa', path: '/#empresa' },
    { label: 'Contato', path: '/#contato' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top micro announcement bar */}
      <div className="bg-[#0B192C] text-slate-300 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Atendimento Especializado para Empresas em Todo o Brasil
            </span>
            <span className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition">
              <PhoneCall className="w-3 h-3 text-amber-400" />
              {companySettings.phone}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick('/admin')}
              className="text-amber-400 hover:text-amber-300 font-semibold text-xs flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800/80 hover:bg-slate-800 transition"
              title="Acesso rápido para demonstração"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Área Restrita / CRM</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('/')}
            className="cursor-pointer py-2"
          >
            <BrandLogo size="md" showTagline={true} />
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            <button
              onClick={() => handleNavClick('/')}
              className={`text-sm font-semibold transition hover:text-amber-600 ${
                activePath === '/' ? 'text-amber-600 font-bold' : 'text-slate-700'
              }`}
            >
              Início
            </button>

            {/* Segments Dropdown */}
            <div className="relative">
              <button
                onClick={() => setSegmentsDropdown(!segmentsDropdown)}
                onMouseEnter={() => setSegmentsDropdown(true)}
                className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-amber-600 transition py-2"
              >
                Segmentos
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${segmentsDropdown ? 'rotate-180' : ''}`} />
              </button>

              {segmentsDropdown && (
                <div 
                  onMouseLeave={() => setSegmentsDropdown(false)}
                  className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 grid gap-1 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Selecione o Setor
                  </div>
                  {sectors.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => handleNavClick(`/catalogo?setor=${s.id}`)}
                      className="flex items-start gap-3 p-2.5 rounded-xl text-left hover:bg-slate-50 transition group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 group-hover:bg-amber-500 group-hover:text-white transition">
                        <span className="text-xs font-bold font-serif">{s.name.charAt(0)}</span>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-800 group-hover:text-amber-600 transition">
                          {s.name}
                        </div>
                        <div className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                          {s.tagline}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('/catalogo')}
              className={`text-sm font-semibold transition hover:text-amber-600 ${
                activePath.startsWith('/catalogo') ? 'text-amber-600 font-bold' : 'text-slate-700'
              }`}
            >
              Catálogo Completo
            </button>

            <a
              href="#diferenciais"
              className="text-sm font-semibold text-slate-700 hover:text-amber-600 transition"
            >
              Diferenciais
            </a>

            <a
              href="#empresa"
              className="text-sm font-semibold text-slate-700 hover:text-amber-600 transition"
            >
              Empresa
            </a>

            <a
              href="#contato"
              className="text-sm font-semibold text-slate-700 hover:text-amber-600 transition"
            >
              Contato
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-3">
            {/* WhatsApp Direct button */}
            <a
              href={`https://wa.me/55${companySettings.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
                'Olá! Gostaria de falar com um especialista da Louzada Uniformes sobre modelos e orçamentos.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-emerald-700 bg-emerald-50 hover:bg-emerald-100 font-semibold text-xs transition border border-emerald-200"
            >
              <MessageCircle className="w-4 h-4 fill-emerald-600 text-white" />
              <span>WhatsApp</span>
            </a>

            {/* Request Quote Button */}
            <button
              onClick={() => onOpenQuoteModal()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-900 font-bold text-xs shadow-md shadow-amber-500/20 hover:shadow-lg hover:shadow-amber-500/30 transition transform active:scale-95"
            >
              <span>SOLICITAR ORÇAMENTO</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenQuoteModal()}
              className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-900 text-xs font-bold"
            >
              Orçamento
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="grid gap-2">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNavClick(link.path)}
                className="flex items-center justify-between p-3 rounded-xl text-left font-semibold text-slate-800 hover:bg-slate-50"
              >
                <span>{link.label}</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </button>
            ))}

            {/* Sectors mobile accordion */}
            <div className="bg-slate-50 rounded-xl p-3">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Nossos 4 Segmentos
              </div>
              <div className="grid gap-1.5">
                {sectors.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => handleNavClick(`/catalogo?setor=${s.id}`)}
                    className="text-left text-xs font-semibold text-slate-700 hover:text-amber-600 py-1 flex items-center justify-between"
                  >
                    <span>• {s.name}</span>
                    <span className="text-[10px] text-amber-700 bg-amber-100/60 px-1.5 py-0.5 rounded font-bold">Ver modelos</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 text-slate-900 font-bold text-sm shadow"
            >
              <span>SOLICITAR ORÇAMENTO ONLINE</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`https://wa.me/55${companySettings.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
                'Olá! Gostaria de solicitar um orçamento pelo WhatsApp com a Louzada Uniformes.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-emerald-500 text-emerald-700 bg-emerald-50 font-bold text-xs"
            >
              <MessageCircle className="w-4 h-4 fill-emerald-600 text-white" />
              <span>Chamar no WhatsApp ({companySettings.phone})</span>
            </a>

            <button
              onClick={() => handleNavClick('/admin')}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              <ShieldCheck className="w-4 h-4 text-slate-500" />
              <span>Acessar Painel Administrativo / CRM</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
