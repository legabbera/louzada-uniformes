import React, { useState } from 'react';
import { 
  Handshake, Plus, Search, Filter, ShoppingCart, 
  ArrowRight, User, Calendar, DollarSign, MessageCircle 
} from 'lucide-react';
import { store } from '../../services/store';
import { Opportunity, OpportunityStage } from '../../types';
import { formatCurrency, formatDate, buildWhatsAppLink } from '../../utils/formatters';

interface OpportunitiesPageProps {
  onNavigate: (path: string) => void;
}

export const OpportunitiesPage: React.FC<OpportunitiesPageProps> = ({ onNavigate }) => {
  const [opportunities, setOpportunities] = useState<Opportunity[]>(() => store.getOpportunities());
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('todas');

  const refreshList = () => {
    setOpportunities(store.getOpportunities());
  };

  const handleStageChange = (id: string, stage: OpportunityStage) => {
    store.updateOpportunityStage(id, stage);
    refreshList();
  };

  const handleConvertToSale = (id: string) => {
    const sale = store.convertOpportunityToSale(id);
    if (sale) {
      alert(`Negociação convertida na Venda ${sale.saleNumber}!`);
      onNavigate(`/admin/vendas?saleId=${sale.id}`);
    }
  };

  const filteredOpps = opportunities.filter(o => {
    if (stageFilter !== 'todas' && o.stage !== stageFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        o.code.toLowerCase().includes(q) ||
        o.customerCompany.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.assignedTo.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Gestão de Negociações & Propostas
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Tabela analítica com controle de valores negociados, probabilidades e conversão em vendas.
          </p>
        </div>

        <button
          onClick={() => onNavigate('/admin/crm?action=new')}
          className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-xs transition"
        >
          <Plus className="w-4 h-4" />
          <span>Nova Negociação</span>
        </button>
      </div>

      {/* Filter and Search */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          <input
            type="text"
            placeholder="Buscar por código, empresa cliente ou vendedor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <select
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value)}
          className="text-xs py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl font-medium"
        >
          <option value="todas">Todas as Etapas do Funil</option>
          <option value="novo_contato">Novo Contato</option>
          <option value="orcamento_enviado">Orçamento Enviado</option>
          <option value="negociacao">Negociação Ativa</option>
          <option value="venda_fechada">Venda Fechada 🏆</option>
          <option value="venda_perdida">Venda Perdida</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-5">Código & Data</th>
                <th className="py-3.5 px-5">Cliente / Empresa</th>
                <th className="py-3.5 px-5">Itens / Quantidade</th>
                <th className="py-3.5 px-5">Valor Negociado</th>
                <th className="py-3.5 px-5">Etapa / Probabilidade</th>
                <th className="py-3.5 px-5">Vendedor</th>
                <th className="py-3.5 px-5 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOpps.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    Nenhuma negociação encontrada.
                  </td>
                </tr>
              ) : (
                filteredOpps.map((opp) => (
                  <tr key={opp.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3.5 px-5">
                      <div className="font-mono font-bold text-slate-900">{opp.code}</div>
                      <div className="text-[10px] text-slate-400">{formatDate(opp.openDate)}</div>
                    </td>

                    <td className="py-3.5 px-5">
                      <div className="font-bold text-slate-900">{opp.customerCompany}</div>
                      <div className="text-[11px] text-slate-500">{opp.customerName}</div>
                    </td>

                    <td className="py-3.5 px-5">
                      {opp.items.length > 0 ? (
                        <div className="text-slate-700">
                          <span className="font-semibold">{opp.items[0].productName}</span>
                          <span className="text-[10px] text-slate-400 block">
                            {opp.items[0].quantity} peças {opp.items.length > 1 ? `(+${opp.items.length - 1})` : ''}
                          </span>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">Diversos</span>
                      )}
                    </td>

                    <td className="py-3.5 px-5">
                      <div className="font-mono font-black text-slate-900 text-sm">
                        {formatCurrency(opp.negotiatedValue || opp.estimatedValue)}
                      </div>
                      {opp.estimatedValue > opp.negotiatedValue && (
                        <span className="text-[10px] text-slate-400 line-through">
                          {formatCurrency(opp.estimatedValue)}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-5">
                      <select
                        value={opp.stage}
                        onChange={(e) => handleStageChange(opp.id, e.target.value as OpportunityStage)}
                        className="text-[11px] font-semibold bg-slate-50 border border-slate-200 rounded-lg p-1"
                      >
                        <option value="novo_contato">Novo Contato</option>
                        <option value="primeiro_atendimento">1º Atendimento</option>
                        <option value="levantamento">Levantamento</option>
                        <option value="orcamento_elaboracao">Em Elaboração</option>
                        <option value="orcamento_enviado">Orçamento Enviado</option>
                        <option value="aguardando_retorno">Aguardando Retorno</option>
                        <option value="negociacao">Negociação Ativa</option>
                        <option value="venda_fechada">Venda Fechada 🏆</option>
                        <option value="venda_perdida">Venda Perdida</option>
                      </select>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        Prob: <strong>{opp.probability}%</strong>
                      </div>
                    </td>

                    <td className="py-3.5 px-5 text-slate-600 font-medium">
                      {opp.assignedTo}
                    </td>

                    <td className="py-3.5 px-5 text-right">
                      {opp.stage !== 'venda_fechada' ? (
                        <button
                          onClick={() => handleConvertToSale(opp.id)}
                          className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center gap-1.5 ml-auto transition"
                        >
                          <ShoppingCart className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Fechar Venda</span>
                        </button>
                      ) : (
                        <span className="text-emerald-700 font-bold text-[11px] bg-emerald-50 px-2 py-0.5 rounded-md">
                          Venda Concretizada
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
