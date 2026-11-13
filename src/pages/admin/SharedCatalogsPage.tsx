import React, { useState } from 'react';
import { 
  Share2, Plus, Search, ExternalLink, MessageCircle, 
  Copy, Check, Calendar, User, Building2, Package, X, Trash2
} from 'lucide-react';
import { store } from '../../services/store';
import { SharedCatalog } from '../../types';
import { formatDate, buildWhatsAppLink } from '../../utils/formatters';

interface SharedCatalogsPageProps {
  onNavigate: (path: string) => void;
}

export const SharedCatalogsPage: React.FC<SharedCatalogsPageProps> = ({ onNavigate }) => {
  const [catalogs, setCatalogs] = useState<SharedCatalog[]>(() => store.getSharedCatalogs());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const customers = store.getCustomers();
  const products = store.getProducts();
  const company = store.getCompanySettings();

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    clientCompany: '',
    clientName: '',
    clientWhatsapp: '',
    showPrices: true,
    discountPercent: '10',
    customMessage: '',
    validUntil: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
    selectedProductIds: [] as string[],
  });

  const refreshList = () => {
    setCatalogs(store.getSharedCatalogs());
  };

  const handleOpenNew = () => {
    const defaultCust = customers[0];
    setFormData({
      title: defaultCust ? `Seleção Especial — ${defaultCust.companyName}` : 'Apresentação Comercial de Uniformes',
      clientCompany: defaultCust?.companyName || '',
      clientName: defaultCust?.name || '',
      clientWhatsapp: defaultCust?.whatsapp || '',
      showPrices: true,
      discountPercent: '10',
      customMessage: 'Preparamos esta curadoria de modelos com tecidos de alta durabilidade e modelagem anatômica para atender a rotina da sua equipe.',
      validUntil: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
      selectedProductIds: [products[0]?.id, products[1]?.id].filter(Boolean),
    });
    setIsModalOpen(true);
  };

  const toggleProductSelection = (id: string) => {
    setFormData(prev => {
      const exists = prev.selectedProductIds.includes(id);
      if (exists) {
        return { ...prev, selectedProductIds: prev.selectedProductIds.filter(pId => pId !== id) };
      } else {
        return { ...prev, selectedProductIds: [...prev.selectedProductIds, id] };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.selectedProductIds.length === 0) {
      alert('Selecione pelo menos 1 produto para montar a apresentação.');
      return;
    }

    const saved = store.saveSharedCatalog({
      title: formData.title,
      clientCompany: formData.clientCompany,
      clientName: formData.clientName,
      clientWhatsapp: formData.clientWhatsapp,
      showPrices: formData.showPrices,
      discountPercent: parseFloat(formData.discountPercent) || 0,
      customMessage: formData.customMessage,
      validUntil: formData.validUntil,
      productIds: formData.selectedProductIds,
    });

    setIsModalOpen(false);
    refreshList();
  };

  const handleCopyLink = (catId: string) => {
    const url = `${window.location.origin}/#/catalogo-cliente/${catId}`;
    navigator.clipboard.writeText(url);
    setCopiedId(catId);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleSendWhatsApp = (cat: SharedCatalog) => {
    const url = `${window.location.origin}/#/catalogo-cliente/${cat.id}`;
    const msg = `Olá ${cat.clientName}!\n\n` +
      `Montamos uma seleção exclusiva de uniformes profissionais para a *${cat.clientCompany}*.\n\n` +
      `Você pode conferir todos os modelos, fotos em alta resolução e detalhes técnicos no link:\n` +
      `${url}\n\n` +
      `Qualquer dúvida ou ajuste na grade, estamos à disposição!`;

    window.open(buildWhatsAppLink(cat.clientWhatsapp || company.whatsapp, msg), '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Catálogos Compartilhados & Apresentações
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Crie apresentações sob medida para clientes específicos, com link exclusivo e envio no WhatsApp.
          </p>
        </div>

        <button
          onClick={handleOpenNew}
          className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-xs transition"
        >
          <Plus className="w-4 h-4" />
          <span>+ Criar Apresentação de Cliente</span>
        </button>
      </div>

      {/* Catalogs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {catalogs.map((cat) => (
          <div
            key={cat.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card flex flex-col justify-between space-y-4 hover:shadow-lg transition"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full">
                  Exclusivo B2B
                </span>
                <span className="text-[10px] text-slate-400">
                  {cat.viewCount || 0} visualizações
                </span>
              </div>

              <div>
                <h3 className="font-bold text-base text-slate-900 leading-snug">{cat.title}</h3>
                <div className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-slate-400" />
                  <span>{cat.clientCompany} ({cat.clientName})</span>
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-xs space-y-1">
                <div><strong>Peças selecionadas:</strong> {cat.productIds.length} modelos</div>
                <div><strong>Validade:</strong> {formatDate(cat.validUntil)}</div>
                {cat.discountPercent ? (
                  <div className="text-emerald-700 font-bold">Desconto aplicado: {cat.discountPercent}%</div>
                ) : null}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onNavigate(`/catalogo-cliente/${cat.id}`)}
                  className="py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1 transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Visualizar</span>
                </button>

                <button
                  onClick={() => handleCopyLink(cat.id)}
                  className="py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1 transition"
                >
                  {copiedId === cat.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === cat.id ? 'Copiado!' : 'Copiar Link'}</span>
                </button>
              </div>

              <button
                onClick={() => handleSendWhatsApp(cat)}
                className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition shadow-xs"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Disparar Proposta no WhatsApp</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Create Shared Catalog */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-black text-slate-900">Montar Catálogo Personalizado para Cliente</h3>
                <p className="text-xs text-slate-500">Selecione os produtos específicos e gere o link para envio</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Select Customer */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                  Cliente Selecionado *
                </label>
                <select
                  onChange={(e) => {
                    const c = customers.find(cust => cust.id === e.target.value);
                    if (c) {
                      setFormData(prev => ({
                        ...prev,
                        clientCompany: c.companyName,
                        clientName: c.name,
                        clientWhatsapp: c.whatsapp,
                        title: `Apresentação Exclusiva — ${c.companyName}`,
                      }));
                    }
                  }}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                >
                  <option value="">Selecione um cliente para preencher automaticamente</option>
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.companyName} ({c.name})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Título da Apresentação *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Empresa Cliente</label>
                  <input
                    type="text"
                    required
                    value={formData.clientCompany}
                    onChange={(e) => setFormData({ ...formData, clientCompany: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">WhatsApp de Envio</label>
                  <input
                    type="tel"
                    value={formData.clientWhatsapp}
                    onChange={(e) => setFormData({ ...formData, clientWhatsapp: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Mensagem Comercial de Apresentação</label>
                <textarea
                  rows={2}
                  value={formData.customMessage}
                  onChange={(e) => setFormData({ ...formData, customMessage: e.target.value })}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl resize-none"
                />
              </div>

              {/* Discount & Validity */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Desconto Especial (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={formData.discountPercent}
                    onChange={(e) => setFormData({ ...formData, discountPercent: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Válido Até</label>
                  <input
                    type="date"
                    value={formData.validUntil}
                    onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              {/* Pick Products to include */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1.5">
                  Selecione os Uniformes que farão parte desta apresentação ({formData.selectedProductIds.length} selecionados):
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-52 overflow-y-auto p-2 bg-slate-50 rounded-2xl border border-slate-200">
                  {products.map(p => {
                    const isSelected = formData.selectedProductIds.includes(p.id);
                    return (
                      <div
                        key={p.id}
                        onClick={() => toggleProductSelection(p.id)}
                        className={`p-2 rounded-xl border flex items-center justify-between cursor-pointer transition text-xs ${
                          isSelected
                            ? 'bg-amber-100/70 border-amber-400 font-bold text-amber-950'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <div className="truncate pr-2">
                          <div>{p.name}</div>
                          <div className="text-[10px] text-slate-400 font-normal">Ref: {p.sku}</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => {}}
                          className="w-4 h-4 text-amber-600 rounded pointer-events-none"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-xs"
                >
                  Criar & Gerar Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
