import React from 'react';
import { BrandLogo } from '../common/BrandLogo';
import { Phone, Mail, MapPin, MessageCircle, Clock, ShieldCheck, Heart } from 'lucide-react';
import { store } from '../../services/store';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const company = store.getCompanySettings();
  const sectors = store.getSectors();

  return (
    <footer className="bg-[#0B192C] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: Brand & Presentation */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo variant="light" size="lg" showTagline={true} />
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mt-3">
              Especialistas em uniformes profissionais e vestuário corporativo masculino e feminino. Unimos ergonomia, tecidos tecnológicos, modelagem impecável e personalização para fortalecer a marca da sua empresa.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={`https://wa.me/55${company.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 hover:bg-emerald-500 hover:text-white transition"
                title="WhatsApp Oficial"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <div className="text-xs text-slate-400">
                <div className="font-semibold text-slate-200">Atendimento Direto</div>
                <div>Segunda a Sexta das 08h às 18h</div>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Navegação</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button onClick={() => onNavigate('/')} className="hover:text-amber-400 transition">Início</button>
              </li>
              <li>
                <button onClick={() => onNavigate('/catalogo')} className="hover:text-amber-400 transition">Catálogo Digital</button>
              </li>
              <li>
                <a href="#diferenciais" className="hover:text-amber-400 transition">Diferenciais Técnicos</a>
              </li>
              <li>
                <a href="#empresa" className="hover:text-amber-400 transition">Nossa Empresa</a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-amber-400 transition">Casos de Sucesso</a>
              </li>
              <li>
                <button onClick={() => onNavigate('/admin')} className="text-amber-400 hover:text-amber-300 font-medium transition flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Painel de Gestão (CRM)
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Sectors */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Segmentos</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {sectors.map((s) => (
                <li key={s.id}>
                  <button 
                    onClick={() => onNavigate(`/catalogo?setor=${s.id}`)}
                    className="hover:text-amber-400 text-left transition line-clamp-1"
                  >
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact info */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase">Fale Conosco</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{company.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>(WhatsApp) {company.whatsapp}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="break-all">{company.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-xs">{company.address}, {company.neighborhood} - {company.city}/{company.state}</span>
              </li>
              <li className="flex items-center gap-2.5 text-xs text-slate-400 pt-1">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <span>CNPJ: {company.cnpj}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Credits & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {company.legalName}. Todos os direitos reservados.
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Política de Privacidade</span>
            <span className="hover:text-slate-400 cursor-pointer">Termos de Fornecimento</span>
            <span className="flex items-center gap-1 text-slate-400">
              Feito com <Heart className="w-3 h-3 text-red-500 fill-red-500" /> para equipes profissionais
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
