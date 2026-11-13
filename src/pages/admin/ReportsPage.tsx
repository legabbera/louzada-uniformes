import React, { useState } from 'react';
import { 
  BarChart3, Download, Printer, Filter, Calendar, 
  DollarSign, ShoppingCart, Users, Award, TrendingUp 
} from 'lucide-react';
import { store } from '../../services/store';
import { formatCurrency, formatDate } from '../../utils/formatters';

export const ReportsPage: React.FC = () => {
  const sales = store.getSales();
  const customers = store.getCustomers();
  const opportunities = store.getOpportunities();

  const totalContracted = sales.reduce((acc, s) => acc + s.total, 0);
  const totalReceived = sales.reduce((acc, s) => acc + s.paidAmount, 0);
  const totalPending = sales.reduce((acc, s) => acc + s.pendingAmount, 0);

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 no-print">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Relatórios Comerciais & Financeiros
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Consolidado executivo de receitas, histórico de fornecimentos e saúde de caixa.
          </p>
        </div>

        <button
          onClick={handlePrintReport}
          className="flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold rounded-xl shadow-2xs transition"
        >
          <Printer className="w-4 h-4 text-slate-500" />
          <span>Imprimir Relatório</span>
        </button>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-card">
          <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
            Receita Total Contratada
          </span>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {formatCurrency(totalContracted)}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Total em vendas fechadas
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-card">
          <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
            Total Efetivamente Recebido
          </span>
          <div className="text-2xl font-black text-emerald-700 font-mono">
            {formatCurrency(totalReceived)}
          </div>
          <div className="text-[11px] text-emerald-600 mt-1 font-semibold">
            {((totalReceived / (totalContracted || 1)) * 100).toFixed(1)}% do faturamento quitado
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-card">
          <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
            Saldo a Receber (Em Aberto)
          </span>
          <div className="text-2xl font-black text-amber-700 font-mono">
            {formatCurrency(totalPending)}
          </div>
          <div className="text-[11px] text-amber-600 mt-1">
            Aguardando entrega de peças ou boleto faturado
          </div>
        </div>
      </div>

      {/* Detailed Sales Report Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-black text-slate-900 text-base">
            Demonstrativo de Vendas & Faturamentos
          </h3>
          <span className="text-xs text-slate-400">{sales.length} vendas registradas</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3 px-5">Nº Pedido</th>
                <th className="py-3 px-5">Cliente</th>
                <th className="py-3 px-5">Data</th>
                <th className="py-3 px-5">Forma Pgto</th>
                <th className="py-3 px-5">Valor Total</th>
                <th className="py-3 px-5">Valor Pago</th>
                <th className="py-3 px-5">Saldo</th>
                <th className="py-3 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sales.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="py-3 px-5 font-mono font-bold text-slate-900">{s.saleNumber}</td>
                  <td className="py-3 px-5 font-semibold text-slate-800">{s.customerCompany}</td>
                  <td className="py-3 px-5 text-slate-500">{formatDate(s.date)}</td>
                  <td className="py-3 px-5 text-slate-600">{s.paymentCondition}</td>
                  <td className="py-3 px-5 font-mono font-bold text-slate-900">{formatCurrency(s.total)}</td>
                  <td className="py-3 px-5 font-mono font-bold text-emerald-700">{formatCurrency(s.paidAmount)}</td>
                  <td className="py-3 px-5 font-mono font-bold text-amber-700">{formatCurrency(s.pendingAmount)}</td>
                  <td className="py-3 px-5 capitalize">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      s.status === 'pago' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
