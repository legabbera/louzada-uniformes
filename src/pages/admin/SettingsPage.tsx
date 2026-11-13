import React, { useState } from 'react';
import { 
  Building2, Save, Check, RefreshCw, Printer, 
  MapPin, Phone, Mail, ShieldAlert, Sparkles 
} from 'lucide-react';
import { store } from '../../services/store';
import { CompanySettings } from '../../types';

export const SettingsPage: React.FC = () => {
  const [company, setCompany] = useState<CompanySettings>(() => store.getCompanySettings());
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    store.saveCompanySettings(company);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleResetData = () => {
    if (window.confirm('Deseja restaurar todos os dados para o padrão de demonstração da Louzada Uniformes?')) {
      store.resetToDefaults();
      setCompany(store.getCompanySettings());
      alert('Dados restaurados com sucesso!');
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Configurações da Empresa & Impressão
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Dados cadastrais da Louzada Uniformes exibidos nos recibos, cabeçalhos e propostas comerciais.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-600" />
          <span>Dados da empresa salvos com sucesso!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Core Company Data */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-4">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-amber-600" />
            <span>Identificação Cadastral & Fiscal</span>
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Nome Fantasia *</label>
              <input
                type="text"
                required
                value={company.name}
                onChange={(e) => setCompany({ ...company, name: e.target.value })}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Razão Social Completa *</label>
              <input
                type="text"
                required
                value={company.legalName}
                onChange={(e) => setCompany({ ...company, legalName: e.target.value })}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">CNPJ *</label>
              <input
                type="text"
                required
                value={company.cnpj}
                onChange={(e) => setCompany({ ...company, cnpj: e.target.value })}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Inscrição Estadual (I.E)</label>
              <input
                type="text"
                value={company.ie}
                onChange={(e) => setCompany({ ...company, ie: e.target.value })}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Telefone Fixo</label>
              <input
                type="text"
                value={company.phone}
                onChange={(e) => setCompany({ ...company, phone: e.target.value })}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">WhatsApp Oficial</label>
              <input
                type="text"
                value={company.whatsapp}
                onChange={(e) => setCompany({ ...company, whatsapp: e.target.value })}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">E-mail Comercial</label>
              <input
                type="email"
                value={company.email}
                onChange={(e) => setCompany({ ...company, email: e.target.value })}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Address and Receipt Footer Note */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-4">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Printer className="w-4 h-4 text-amber-600" />
            <span>Endereço & Rodapé do Recibo Digital</span>
          </h3>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Logradouro / Bairro</label>
              <input
                type="text"
                value={`${company.address}, ${company.neighborhood}`}
                onChange={(e) => {
                  const parts = e.target.value.split(',');
                  setCompany({ ...company, address: parts[0] || '', neighborhood: parts[1] || '' });
                }}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Cidade / UF</label>
              <input
                type="text"
                value={`${company.city}/${company.state}`}
                onChange={(e) => {
                  const parts = e.target.value.split('/');
                  setCompany({ ...company, city: parts[0] || '', state: parts[1] || '' });
                }}
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
              Nota Legal de Rodapé nos Recibos Digitais (A4 e A5)
            </label>
            <textarea
              rows={2}
              value={company.receiptFooterNote}
              onChange={(e) => setCompany({ ...company, receiptFooterNote: e.target.value })}
              className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl resize-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handleResetData}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Restaurar Dados Demo</span>
          </button>

          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-md transition"
          >
            <Save className="w-4 h-4" />
            <span>Salvar Alterações</span>
          </button>
        </div>
      </form>
    </div>
  );
};
