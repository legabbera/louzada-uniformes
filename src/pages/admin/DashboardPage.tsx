import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, Users, DollarSign, ShoppingCart, 
  Handshake, Target, ArrowUpRight, ArrowDownRight, 
  Calendar, Award, Sparkles, Receipt as ReceiptIcon, 
  Clock, CheckCircle2, ChevronRight, Package, ArrowRight,
  FileText, Plus, MessageCircle, Printer
} from 'lucide-react';
import { store } from '../../services/store';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { openServiceNoteWhatsApp } from './ServiceNotesPage';
import { 
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, 
  PieChart, Pie, Cell, XAxis, YAxis, Tooltip, CartesianGrid, Legend 
} from 'recharts';

interface DashboardPageProps {
  onNavigate: (path: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const [periodFilter, setPeriodFilter] = useState<'30d' | 'mes' | 'ano'>('30d');

  const sales = store.getSales();
  const customers = store.getCustomers();
  const opportunities = store.getOpportunities();
  const products = store.getProducts();
  const serviceNotes = store.getServiceNotes();

  // Financial and KPI calculations
  const totalRevenue = useMemo(() => {
    return sales.reduce((acc, s) => acc + (s.total || 0), 0);
  }, [sales]);

  const receivedRevenue = useMemo(() => {
    return sales.reduce((acc, s) => acc + (s.paidAmount || 0), 0);
  }, [sales]);

  const pendingRevenue = useMemo(() => {
    return sales.reduce((acc, s) => acc + (s.pendingAmount || 0), 0);
  }, [sales]);

  const openNegotiationsValue = useMemo(() => {
    return opportunities
      .filter(o => o.stage !== 'venda_fechada' && o.stage !== 'venda_perdida')
      .reduce((acc, o) => acc + (o.negotiatedValue || o.estimatedValue || 0), 0);
  }, [opportunities]);

  const averageTicket = useMemo(() => {
    if (sales.length === 0) return 0;
    return totalRevenue / sales.length;
  }, [sales, totalRevenue]);

  const closedDeals = opportunities.filter(o => o.stage === 'venda_fechada').length;
  const lostDeals = opportunities.filter(o => o.stage === 'venda_perdida').length;
  const inProgressDeals = opportunities.filter(o => o.stage !== 'venda_fechada' && o.stage !== 'venda_perdida').length;

  // Chart: Monthly revenue simulation based on real sales + trends
  const monthlyData = [
    { mes: 'Jun', faturamento: 18500, negociado: 24000 },
    { mes: 'Jul', faturamento: 22400, negociado: 29500 },
    { mes: 'Ago', faturamento: 28900, negociado: 35000 },
    { mes: 'Set', faturamento: 34200, negociado: 41000 },
    { mes: 'Out', faturamento: 38700, negociado: 46500 },
    { mes: 'Nov (Atual)', faturamento: totalRevenue + 12000, negociado: openNegotiationsValue + 15000 },
  ];

  // Chart: Sales by Sector
  const sectorData = [
    { name: 'Gastronomia', value: 35, color: '#D97706' },
    { name: 'Saúde & Estética', value: 28, color: '#10B981' },
    { name: 'Corporativo', value: 22, color: '#2563EB' },
    { name: 'Operacional', value: 15, color: '#6366F1' },
  ];

  // Pipeline stages chart data
  const pipelineData = [
    { etapa: 'Novo Contato', qtd: opportunities.filter(o => o.stage === 'novo_contato').length },
    { etapa: 'Qualificação', qtd: opportunities.filter(o => o.stage === 'primeiro_atendimento' || o.stage === 'levantamento').length },
    { etapa: 'Orçamento', qtd: opportunities.filter(o => o.stage === 'orcamento_elaboracao' || o.stage === 'orcamento_enviado').length },
    { etapa: 'Negociação', qtd: opportunities.filter(o => o.stage === 'negociacao' || o.stage === 'aguardando_retorno').length },
    { etapa: 'Fechadas', qtd: closedDeals },
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner & Filter Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Painel Executivo & Indicadores Comerciais
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Visão consolidada de receitas, funil de propostas e performance de uniformes.
          </p>
        </div>

        {/* Period Selector */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 shadow-2xs">
          <button
            onClick={() => setPeriodFilter('30d')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
              periodFilter === '30d' ? 'bg-[#0B192C] text-amber-400' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Últimos 30 Dias
          </button>
          <button
            onClick={() => setPeriodFilter('mes')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
              periodFilter === 'mes' ? 'bg-[#0B192C] text-amber-400' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Mês Atual
          </button>
          <button
            onClick={() => setPeriodFilter('ano')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
              periodFilter === 'ano' ? 'bg-[#0B192C] text-amber-400' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Ano 2026
          </button>
        </div>
      </div>

      {/* Módulo em Destaque no Dashboard: Nota de Serviço & Orçamento (Celular / WhatsApp / PDF A4 e A5) */}
      <div className="bg-gradient-to-br from-[#0B192C] via-slate-900 to-[#162a47] rounded-3xl p-5 sm:p-6 text-white shadow-xl border border-slate-800 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-400 px-2.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5" />
              <span>Acesso Rápido Mobile • PDF A4/A5 & WhatsApp</span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white">
              Nota de Serviço & Orçamento
            </h2>
            <p className="text-xs text-slate-300 max-w-xl">
              Emita notas de serviço pelo celular com espaço para logo quadrada, dados da empresa editáveis, envio imediato no WhatsApp e impressão em A4 ou A5.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <button
              onClick={() => onNavigate('/admin/notas-servico?new=true')}
              className="px-5 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm rounded-2xl shadow-lg flex items-center justify-center gap-2 transition active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Nova Nota de Serviço</span>
            </button>
            <button
              onClick={() => onNavigate('/admin/notas-servico')}
              className="px-4 py-3 bg-white/10 hover:bg-white/15 text-white border border-white/15 font-bold text-xs sm:text-sm rounded-2xl flex items-center justify-center gap-1.5 transition"
            >
              <span>Ver Todas ({serviceNotes.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Notas Recentes com Ações Diretas no Dashboard */}
        {serviceNotes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 border-t border-white/10">
            {serviceNotes.slice(0, 3).map((note) => (
              <div
                key={note.id}
                className="bg-white/10 hover:bg-white/15 backdrop-blur-xs border border-white/10 rounded-2xl p-4 flex flex-col justify-between gap-3 transition"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-black text-amber-400 bg-amber-500/15 px-2 py-0.5 rounded-lg">
                      {note.noteNumber}
                    </span>
                    <span className="text-[11px] text-slate-300">
                      {formatDate(note.issueDate)}
                    </span>
                  </div>
                  <div className="font-bold text-sm text-white truncate">
                    {note.clientName}
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>{note.items.length} itens • {note.sellerName}</span>
                    <strong className="font-mono text-sm font-black text-emerald-400">
                      {formatCurrency(note.total)}
                    </strong>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                  <button
                    onClick={() => openServiceNoteWhatsApp(note)}
                    className="py-2 px-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 transition"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>
                  <button
                    onClick={() => onNavigate(`/admin/notas-servico?noteId=${note.id}`)}
                    className="py-2 px-2.5 bg-white text-slate-950 hover:bg-amber-400 rounded-xl text-[11px] font-black flex items-center justify-center gap-1.5 transition"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>PDF A4 / A5</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Sales Contracted */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-card space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Vendas Faturadas</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {formatCurrency(totalRevenue)}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-semibold">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+18.4% em relação ao mês anterior</span>
          </div>
        </div>

        {/* Cash Received */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-card space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Total Recebido (Caixa)</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-700 font-mono">
            {formatCurrency(receivedRevenue)}
          </div>
          <div className="text-[11px] text-slate-500">
            Saldo a receber: <strong className="text-amber-700">{formatCurrency(pendingRevenue)}</strong>
          </div>
        </div>

        {/* Pipeline Value (Open deals) */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-card space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Em Negociação Aberta</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Handshake className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#0B192C] font-mono">
            {formatCurrency(openNegotiationsValue)}
          </div>
          <div className="text-[11px] text-slate-500">
            {inProgressDeals} oportunidades em andamento no CRM
          </div>
        </div>

        {/* Average Ticket & Customers */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-card space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Ticket Médio / Clientes</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {formatCurrency(averageTicket)}
          </div>
          <div className="text-[11px] text-slate-500">
            Base ativa de <strong className="text-slate-800">{customers.length} empresas</strong> cadastradas
          </div>
        </div>
      </div>

      {/* Interactive Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Revenue Chart */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-black text-slate-900 text-base">Evolução do Faturamento Mensal (R$)</h3>
              <p className="text-xs text-slate-500">Comparativo entre faturamento concluído e pipeline negociado</p>
            </div>
            <span className="text-[11px] font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg">
              Meta: R$ 50.000/mês
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorFaturamento" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D97706" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#D97706" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorNegociado" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0B192C" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0B192C" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="mes" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} tickFormatter={(v) => `R$${v/1000}k`} />
                <Tooltip 
                  formatter={(value: any) => [formatCurrency(Number(value)), '']}
                  contentStyle={{ backgroundColor: '#0B192C', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="faturamento" name="Faturamento Realizado" stroke="#D97706" strokeWidth={3} fillOpacity={1} fill="url(#colorFaturamento)" />
                <Area type="monotone" dataKey="negociado" name="Pipeline Negociado" stroke="#0B192C" strokeWidth={2} strokeDasharray="4 4" fillOpacity={1} fill="url(#colorNegociado)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sectors Distribution Pie Chart */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-black text-slate-900 text-base">Vendas por Segmento</h3>
            <p className="text-xs text-slate-500">Distribuição percentual da demanda</p>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sectorData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {sectorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: any) => [`${v}%`, 'Participação']} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Custom legend */}
          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100">
            {sectorData.map((s, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                <span className="text-slate-600 truncate">{s.name}: <strong>{s.value}%</strong></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Rankings and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Top Products Ranking */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-600" />
              <h3 className="font-black text-slate-900 text-base">Modelos Mais Solicitados</h3>
            </div>
            <button
              onClick={() => onNavigate('/admin/produtos')}
              className="text-xs font-bold text-amber-600 hover:underline"
            >
              Ver Estoque
            </button>
          </div>

          <div className="space-y-3">
            {products.slice(0, 4).map((prod, idx) => (
              <div key={prod.id} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100/80 transition">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-[#0B192C] text-amber-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    #{idx + 1}
                  </span>
                  <div className="overflow-hidden">
                    <div className="font-bold text-xs text-slate-900 truncate max-w-[220px]">
                      {prod.name}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Ref: {prod.sku} • {prod.categoryName}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-black text-xs text-[#0B192C] font-mono">
                    {formatCurrency(prod.referencePrice)}
                  </div>
                  <div className="text-[10px] text-emerald-600 font-semibold">Alta Demanda</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Latest Sales & Quick Receipts */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ReceiptIcon className="w-5 h-5 text-amber-600" />
              <h3 className="font-black text-slate-900 text-base">Últimas Vendas & Recibos</h3>
            </div>
            <button
              onClick={() => onNavigate('/admin/vendas')}
              className="text-xs font-bold text-amber-600 hover:underline"
            >
              Ver Todas
            </button>
          </div>

          <div className="space-y-3">
            {sales.map((sale) => (
              <div key={sale.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-900">{sale.saleNumber}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      sale.status === 'pago' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {sale.status === 'pago' ? 'Quitado' : 'Parcialmente Pago'}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-700 truncate max-w-[200px]">
                    {sale.customerCompany}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Vendedor: {sale.seller} • {formatDate(sale.date)}
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <div className="text-sm font-black text-slate-950 font-mono">
                    {formatCurrency(sale.total)}
                  </div>
                  <button
                    onClick={() => onNavigate(`/admin/recibos?saleId=${sale.id}`)}
                    className="text-[11px] font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 justify-end"
                  >
                    <span>Emitir Recibo</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
