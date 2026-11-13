import React, { useState } from 'react';
import { 
  Kanban, Plus, DollarSign, Calendar, User, 
  ArrowRight, ArrowLeft, CheckCircle2, XCircle, 
  ChevronRight, ShoppingCart, MessageCircle, MoreVertical,
  X, Check, Building2, Package
} from 'lucide-react';
import { store } from '../../services/store';
import { Opportunity, OpportunityStage } from '../../types';
import { formatCurrency, formatDate, buildWhatsAppLink } from '../../utils/formatters';

interface CrmKanbanPageProps {
  onNavigate: (path: string) => void;
}

const STAGES: { id: OpportunityStage; label: string; color: string }[] = [
  { id: 'novo_contato', label: '1. Novo Contato', color: 'border-blue-400 bg-blue-50/50' },
  { id: 'primeiro_atendimento', label: '2. 1º Atendimento', color: 'border-sky-400 bg-sky-50/50' },
  { id: 'levantamento', label: '3. Levantamento', color: 'border-indigo-400 bg-indigo-50/50' },
  { id: 'orcamento_elaboracao', label: '4. Em Elaboração', color: 'border-purple-400 bg-purple-50/50' },
  { id: 'orcamento_enviado', label: '5. Orçamento Enviado', color: 'border-amber-400 bg-amber-50/50' },
  { id: 'aguardando_retorno', label: '6. Aguard. Retorno', color: 'border-orange-400 bg-orange-50/50' },
  { id: 'negociacao', label: '7. Negociação Ativa', color: 'border-teal-400 bg-teal-50/50' },
  { id: 'venda_fechada', label: '8. Venda Fechada 🏆', color: 'border-emerald-500 bg-emerald-50/50' },
  { id: 'venda_perdida', label: '9. Venda Perdida', color: 'border-rose-400 bg-rose-50/50' },
];

export const CrmKanbanPage: React.FC<CrmKanbanPageProps> = ({ onNavigate }) => {
  const [opportunities, setOpportunities] = useState<Opportunity[]>(() => store.getOpportunities());
  const [selectedOpp, setSelectedOpp] = useState<Opportunity | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const customers = store.getCustomers();
  const products = store.getProducts();

  // Form state
  const [formData, setFormData] = useState({
    customerId: '',
    assignedTo: 'Roberto Louzada',
    stage: 'novo_contato' as OpportunityStage,
    estimatedValue: '3500',
    negotiatedValue: '3500',
    probability: '60',
    expectedCloseDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
    notes: '',
    productId: products[0]?.id || '',
    quantity: '20',
  });

  const refreshList = () => {
    setOpportunities(store.getOpportunities());
  };

  const handleStageChange = (oppId: string, newStage: OpportunityStage) => {
    store.updateOpportunityStage(oppId, newStage);
    refreshList();
  };

  const handleConvertToSale = (oppId: string) => {
    const sale = store.convertOpportunityToSale(oppId);
    if (sale) {
      alert(`Negociação convertida com sucesso na Venda ${sale.saleNumber}! Redirecionando para o controle de vendas...`);
      onNavigate(`/admin/vendas?saleId=${sale.id}`);
    }
  };

  const handleOpenNew = () => {
    setFormData({
      customerId: customers[0]?.id || '',
      assignedTo: 'Roberto Louzada',
      stage: 'novo_contato',
      estimatedValue: '3500',
      negotiatedValue: '3500',
      probability: '60',
      expectedCloseDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
      notes: '',
      productId: products[0]?.id || '',
      quantity: '20',
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cust = customers.find(c => c.id === formData.customerId);
    const prod = products.find(p => p.id === formData.productId);
    const qty = parseInt(formData.quantity) || 10;
    const estVal = parseFloat(formData.estimatedValue) || (prod ? prod.referencePrice * qty : 1500);

    store.saveOpportunity({
      customerId: formData.customerId,
      customerName: cust?.name || 'Cliente',
      customerCompany: cust?.companyName || 'Empresa',
      customerWhatsapp: cust?.whatsapp || '',
      assignedTo: formData.assignedTo,
      stage: formData.stage,
      estimatedValue: estVal,
      negotiatedValue: parseFloat(formData.negotiatedValue) || estVal,
      probability: parseInt(formData.probability) || 50,
      expectedCloseDate: formData.expectedCloseDate,
      notes: formData.notes,
      items: prod ? [
        {
          productId: prod.id,
          productName: prod.name,
          quantity: qty,
          unitPrice: prod.referencePrice,
          subtotal: prod.referencePrice * qty,
        }
      ] : [],
    });

    setIsModalOpen(false);
    refreshList();
  };

  // Group opportunities by stage
  const getOpportunitiesByStage = (stage: OpportunityStage) => {
    return opportunities.filter(o => o.stage === stage);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Funil Comercial & CRM Kanban
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Acompanhe o ciclo de cada oportunidade desde o 1º contato até o fechamento da venda.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('/admin/negociacoes')}
            className="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl"
          >
            Visualizar em Tabela
          </button>
          <button
            onClick={handleOpenNew}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-xs transition"
          >
            <Plus className="w-4 h-4" />
            <span>+ Nova Oportunidade</span>
          </button>
        </div>
      </div>

      {/* Kanban Board Horizontal Scroll Container */}
      <div className="overflow-x-auto pb-6 scrollbar-none">
        <div className="flex gap-4 min-w-[1900px] items-start">
          {STAGES.map((col) => {
            const oppsInCol = getOpportunitiesByStage(col.id);
            const totalColValue = oppsInCol.reduce((acc, o) => acc + (o.negotiatedValue || o.estimatedValue || 0), 0);

            return (
              <div
                key={col.id}
                className="w-72 bg-slate-100/80 rounded-3xl p-3.5 border border-slate-200/90 flex flex-col shrink-0 space-y-3"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between px-1">
                  <div>
                    <h3 className="font-extrabold text-xs text-slate-900">{col.label}</h3>
                    <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                      {formatCurrency(totalColValue)}
                    </div>
                  </div>
                  <span className="w-6 h-6 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center">
                    {oppsInCol.length}
                  </span>
                </div>

                {/* Column Cards */}
                <div className="space-y-3 min-h-[300px]">
                  {oppsInCol.length === 0 ? (
                    <div className="h-32 border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center text-[11px] text-slate-400">
                      Nenhum card nesta etapa
                    </div>
                  ) : (
                    oppsInCol.map((opp) => (
                      <div
                        key={opp.id}
                        className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md transition space-y-3 group"
                      >
                        {/* Top info */}
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-mono text-[10px] font-bold text-slate-400">
                            {opp.code}
                          </span>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-50 text-amber-800">
                            {opp.probability}% prob.
                          </span>
                        </div>

                        <div>
                          <div className="font-bold text-xs text-slate-900 group-hover:text-amber-600 transition">
                            {opp.customerCompany}
                          </div>
                          <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                            <User className="w-3 h-3 text-slate-400" />
                            <span>{opp.customerName}</span>
                          </div>
                        </div>

                        {/* Items preview */}
                        {opp.items.length > 0 && (
                          <div className="text-[11px] bg-slate-50 p-2 rounded-xl border border-slate-100 text-slate-600">
                            <span className="font-semibold text-slate-800 block">
                              {opp.items[0].productName}
                            </span>
                            <span className="text-[10px] text-slate-500">
                              {opp.items[0].quantity} peças {opp.items.length > 1 ? `(+${opp.items.length - 1} modelos)` : ''}
                            </span>
                          </div>
                        )}

                        {/* Value and close date */}
                        <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                          <div>
                            <span className="text-[10px] text-slate-400 block">Valor:</span>
                            <span className="font-mono font-black text-slate-900">
                              {formatCurrency(opp.negotiatedValue || opp.estimatedValue)}
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] text-slate-400 block">Previsão:</span>
                            <span className="text-[10px] font-medium text-slate-600">
                              {formatDate(opp.expectedCloseDate)}
                            </span>
                          </div>
                        </div>

                        {/* Stage Movement Controls */}
                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-1">
                          {/* Stage change dropdown */}
                          <select
                            value={opp.stage}
                            onChange={(e) => handleStageChange(opp.id, e.target.value as OpportunityStage)}
                            className="text-[10px] font-semibold bg-slate-50 border border-slate-200 rounded-lg py-1 px-1.5 text-slate-700"
                          >
                            {STAGES.map(s => (
                              <option key={s.id} value={s.id}>{s.label}</option>
                            ))}
                          </select>

                          {/* Quick Convert Button if negotiation is mature */}
                          {opp.stage !== 'venda_fechada' && opp.stage !== 'venda_perdida' && (
                            <button
                              onClick={() => handleConvertToSale(opp.id)}
                              className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center gap-1 transition"
                              title="Converter esta negociação em Venda Oficial"
                            >
                              <ShoppingCart className="w-3 h-3 text-emerald-600" />
                              <span>Fechar Venda</span>
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal: Add New Opportunity */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-black text-slate-900">Nova Oportunidade no Funil</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Cliente / Empresa *</label>
                <select
                  required
                  value={formData.customerId}
                  onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                >
                  <option value="">Selecione um cliente cadastrado</option>
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.companyName} ({c.name})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Uniforme Principal</label>
                  <select
                    value={formData.productId}
                    onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {products.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Qtd. Prevista</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Valor Negociado (R$)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.negotiatedValue}
                    onChange={(e) => setFormData({ ...formData, negotiatedValue: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Etapa Inicial</label>
                  <select
                    value={formData.stage}
                    onChange={(e) => setFormData({ ...formData, stage: e.target.value as any })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {STAGES.map(s => (
                      <option key={s.id} value={s.id}>{s.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Previsão Fechamento</label>
                  <input
                    type="date"
                    value={formData.expectedCloseDate}
                    onChange={(e) => setFormData({ ...formData, expectedCloseDate: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Responsável</label>
                  <input
                    type="text"
                    value={formData.assignedTo}
                    onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Notas da Negociação</label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Informações sobre exigências de tecido ou amostras enviadas..."
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl resize-none"
                />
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
                  Salvar Oportunidade
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
