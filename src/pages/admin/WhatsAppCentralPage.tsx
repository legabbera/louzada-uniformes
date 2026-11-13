import React, { useState } from 'react';
import { 
  MessageSquare, Send, Check, Phone, Sparkles, 
  ExternalLink, MessageCircle, Copy, AlertCircle, Save 
} from 'lucide-react';
import { store } from '../../services/store';
import { buildWhatsAppLink } from '../../utils/formatters';

export const WhatsAppCentralPage: React.FC = () => {
  const [settings, setSettings] = useState(() => store.getWhatsAppSettings());
  const [company, setCompany] = useState(() => store.getCompanySettings());
  const [testNumber, setTestNumber] = useState('11987654321');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    store.saveWhatsAppSettings(settings);
    store.saveCompanySettings({
      ...company,
      whatsapp: settings.phoneNumber,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleTestLink = (template: string) => {
    const formatted = template
      .replace('{PRODUTO}', 'Dólmã Chef Executive Masculina')
      .replace('{SKU}', 'DOL-M-PREMIUM')
      .replace('{QUANTIDADE}', '25')
      .replace('{EMPRESA}', 'Restaurante Exemplo')
      .replace('{CLIENTE}', 'Carlos Silva')
      .replace('{NUMERO_RECIBO}', 'REC-2026-0128')
      .replace('{VALOR}', 'R$ 3.075,00')
      .replace('{LINK_CATALOGO}', `${window.location.origin}/#/catalogo-cliente/cat-share-001`);

    window.open(buildWhatsAppLink(testNumber, formatted), '_blank');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Central de Comunicação & WhatsApp
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Configuração do número comercial e modelos de mensagens para orçamentos, recibos e catálogos.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-600" />
          <span>Configurações do WhatsApp atualizadas com sucesso!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Main Phone Setting */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-4">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Phone className="w-4 h-4 text-emerald-600" />
            <span>Número Comercial do WhatsApp</span>
          </h3>

          <div className="max-w-md">
            <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
              Telefone WhatsApp (DDD + Número sem formatação) *
            </label>
            <div className="flex gap-2">
              <span className="px-3 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-600 flex items-center">
                +55
              </span>
              <input
                type="text"
                required
                value={settings.phoneNumber}
                onChange={(e) => setSettings({ ...settings, phoneNumber: e.target.value })}
                className="flex-1 text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-slate-900"
              />
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Este número receberá todos os cliques em botões de orçamentos e dúvidas dos clientes.
            </p>
          </div>
        </div>

        {/* Message Templates */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-5">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-amber-600" />
            <span>Modelos de Mensagens Automáticas (Templates)</span>
          </h3>

          {/* Template 1: Solicitação de Orçamento */}
          <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800">
                1. Solicitação de Orçamento pelo Site
              </label>
              <button
                type="button"
                onClick={() => handleTestLink(settings.quoteTemplate)}
                className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Testar Mensagem</span>
              </button>
            </div>
            <textarea
              rows={2}
              value={settings.quoteTemplate}
              onChange={(e) => setSettings({ ...settings, quoteTemplate: e.target.value })}
              className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl font-mono text-slate-800 resize-none"
            />
            <div className="text-[10px] text-slate-400">
              Variáveis: <code>{'{PRODUTO}'}</code>, <code>{'{SKU}'}</code>, <code>{'{QUANTIDADE}'}</code>, <code>{'{EMPRESA}'}</code>
            </div>
          </div>

          {/* Template 2: Envio de Recibo */}
          <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800">
                2. Envio de Confirmação de Recibo Digital
              </label>
              <button
                type="button"
                onClick={() => handleTestLink(settings.receiptTemplate)}
                className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Testar Mensagem</span>
              </button>
            </div>
            <textarea
              rows={2}
              value={settings.receiptTemplate}
              onChange={(e) => setSettings({ ...settings, receiptTemplate: e.target.value })}
              className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl font-mono text-slate-800 resize-none"
            />
            <div className="text-[10px] text-slate-400">
              Variáveis: <code>{'{CLIENTE}'}</code>, <code>{'{NUMERO_RECIBO}'}</code>, <code>{'{VALOR}'}</code>
            </div>
          </div>

          {/* Template 3: Compartilhamento de Catálogo */}
          <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800">
                3. Compartilhamento de Catálogo Customizado
              </label>
              <button
                type="button"
                onClick={() => handleTestLink(settings.catalogTemplate)}
                className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Testar Mensagem</span>
              </button>
            </div>
            <textarea
              rows={2}
              value={settings.catalogTemplate}
              onChange={(e) => setSettings({ ...settings, catalogTemplate: e.target.value })}
              className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-xl font-mono text-slate-800 resize-none"
            />
            <div className="text-[10px] text-slate-400">
              Variáveis: <code>{'{CLIENTE}'}</code>, <code>{'{EMPRESA}'}</code>, <code>{'{LINK_CATALOGO}'}</code>
            </div>
          </div>
        </div>

        {/* Cloud API Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-xs text-blue-900 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong className="block">Arquitetura Pronta para WhatsApp Business Cloud API</strong>
            <p className="text-blue-800 leading-relaxed text-[11px]">
              O sistema utiliza links estruturados `wa.me` para compatibilidade instantânea com celulares e computadores. A estrutura de webhooks e templates está pronta para conexão com a API oficial da Meta quando contratada.
            </p>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-md transition"
          >
            <Save className="w-4 h-4" />
            <span>Salvar Configurações do WhatsApp</span>
          </button>
        </div>
      </form>
    </div>
  );
};
