import React, { useState } from 'react';
import { BrandLogo } from '../common/BrandLogo';
import { MessageCircle, Menu, X, ArrowRight, ShieldCheck, ChevronDown, PhoneCall, UtensilsCrossed } from 'lucide-react';
import { store } from '../../services/store';

interface HeaderProps {
  onOpenQuoteModal: (initialProduct?: any) => void;
  onNavigate: (path: string) => void;
  activePath?: string;
}

export const Header: React.FC<HeaderProps> = ({ onOpenQuoteModal, onNavigate, activePath = '/' }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [linesDropdown, setLinesDropdown] = useState(false);
  const companySettings = store.getCompanySettings();
  const categories = store.getCategories();

  const handleNavClick = (path: string) => {
    setMobileMenuOpen(false);
    setLinesDropdown(false);
    onNavigate(path);
  };

  const navLinks = [
    { label: 'Início', path: '/' },
    { label: 'Catálogo Gastronomia', path: '/catalogo' },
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
              <span className="w-2 h-2 rounded-full bg-[#A33239] animate-pulse" />
              Uniformes Sob Medida para Restaurantes, Chefs & Hotelaria
            </span>
            <span className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition">
              <PhoneCall className="w-3 h-3 text-[#F1A8AE]" />
              {companySettings.phone}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick('/admin')}
              className="text-white hover:bg-[#89272D] font-semibold text-xs flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#A33239] transition shadow-xs"
              title="Acessar Painel Administrativo e Nota de Serviço"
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
              className={`text-sm font-semibold transition hover:text-[#A33239] ${
                activePath === '/' ? 'text-[#A33239] font-bold' : 'text-slate-700'
              }`}
            >
              Início
            </button>

            {/* Gastronomy Lines Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLinesDropdown(!linesDropdown)}
                onMouseEnter={() => setLinesDropdown(true)}
                className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-[#A33239] transition py-2"
              >
                Gastronomia
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${linesDropdown ? 'rotate-180' : ''}`} />
              </button>

              {linesDropdown && (
                <div 
                  onMouseLeave={() => setLinesDropdown(false)}
                  className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 grid gap-1 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Linhas de Gastronomia
                  </div>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleNavClick(`/catalogo?categoria=${cat.id}`)}
                      className="flex items-center gap-3 p-2.5 rounded-xl text-left hover:bg-[#FDF2F3] transition group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#FDF2F3] text-[#A33239] flex items-center justify-center shrink-0 group-hover:bg-[#A33239] group-hover:text-white transition">
                        <UtensilsCrossed className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-800 group-hover:text-[#A33239] transition">
                          {cat.name}
                        </div>
                        <div className="text-[11px] text-slate-500 line-clamp-1">
                          Modelagens masculina, feminina e unissex
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('/catalogo')}
              className={`text-sm font-semibold transition hover:text-[#A33239] ${
                activePath.startsWith('/catalogo') ? 'text-[#A33239] font-bold' : 'text-slate-700'
              }`}
            >
              Catálogo Completo
            </button>

            <a
              href="#diferenciais"
              className="text-sm font-semibold text-slate-700 hover:text-[#A33239] transition"
            >
              Diferenciais
            </a>

            <a
              href="#empresa"
              className="text-sm font-semibold text-slate-700 hover:text-[#A33239] transition"
            >
              Empresa
            </a>

            <a
              href="#contato"
              className="text-sm font-semibold text-slate-700 hover:text-[#A33239] transition"
            >
              Contato
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-3">
            {/* WhatsApp Direct button */}
            <a
              href={`https://wa.me/55${companySettings.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
                'Olá! Gostaria de falar com um especialista da Louzada Uniformes sobre uniformes de gastronomia e orçamentos.'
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
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#A33239] hover:bg-[#89272D] text-white font-bold text-xs shadow-md shadow-[#A33239]/25 hover:shadow-lg hover:shadow-[#A33239]/35 transition transform active:scale-95"
            >
              <span>SOLICITAR ORÇAMENTO</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => onOpenQuoteModal()}
              className="px-3 py-1.5 rounded-lg bg-[#A33239] text-white text-xs font-bold shadow-xs"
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

            {/* Gastronomy Lines mobile accordion */}
            <div className="bg-[#FDF2F3] rounded-xl p-3 border border-[#F8D0D3]">
              <div className="text-xs font-bold text-[#A33239] uppercase tracking-wider mb-2">
                Linhas de Gastronomia
              </div>
              <div className="grid gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleNavClick(`/catalogo?categoria=${cat.id}`)}
                    className="text-left text-xs font-semibold text-slate-800 hover:text-[#A33239] py-1 flex items-center justify-between"
                  >
                    <span>• {cat.name}</span>
                    <span className="text-[10px] text-white bg-[#A33239] px-1.5 py-0.5 rounded font-bold">Ver modelos</span>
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
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#A33239] text-white font-bold text-sm shadow"
            >
              <span>SOLICITAR ORÇAMENTO ONLINE</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`https://wa.me/55${companySettings.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
                'Olá! Gostaria de solicitar um orçamento de uniformes gastronômicos pelo WhatsApp com a Louzada Uniformes.'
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
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-[#A33239] hover:text-[#89272D]"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Acessar Painel Administrativo / Nota de Serviço</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
