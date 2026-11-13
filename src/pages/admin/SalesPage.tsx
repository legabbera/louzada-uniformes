import React, { useState } from 'react';
import { 
  ShoppingCart, Plus, Search, DollarSign, Receipt as ReceiptIcon, 
  Calendar, CheckCircle2, Clock, X, Eye, FileText, ArrowRight
} from 'lucide-react';
import { store } from '../../services/store';
import { Sale, SaleStatus } from '../../types';
import { formatCurrency, formatDate } from '../../utils/formatters';

interface SalesPageProps {
  onNavigate: (path: string) => void;
  initialSaleId?: string | null;
}

export const SalesPage: React.FC<SalesPageProps> = ({ onNavigate, initialSaleId }) => {
  const [sales, setSales] = useState<Sale[]>(() => store.getSales());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('todos');
  const [selectedSale, setSelectedSale] = useState<Sale | null>(() => {
    if (initialSaleId) return store.getSaleById(initialSaleId) || null;
    return null;
  });
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Pix');

  const refreshList = () => {
    setSales(store.getSales());
    if (selectedSale) {
      setSelectedSale(store.getSaleById(selectedSale.id) || null);
    }
  };

  const handleRegisterPayment = (sale: Sale) => {
    setSelectedSale(sale);
    setPaymentAmount(sale.pendingAmount.toString());
    setPaymentModalOpen(true);
  };

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSale) return;

    const amount = parseFloat(paymentAmount) || 0;
    if (amount <= 0) {
      alert('Informe um valor de pagamento válido.');
      return;
    }

    const newPaid = (selectedSale.paidAmount || 0) + amount;
    const updatedSale = store.saveSale({
      id: selectedSale.id,
      paidAmount: newPaid,
    });

    // Automatically generate Receipt
    const receipt = store.saveReceipt({
      payerName: updatedSale.customerCompany || updatedSale.customerName,
      payerDocument: updatedSale.customerDocument,
      amount: amount,
      description: `Pagamento recebido referente à venda ${updatedSale.saleNumber} (${updatedSale.items.map(i => i.productName).join(', ')}).`,
      referenceSaleId: updatedSale.id,
      saleNumber: updatedSale.saleNumber,
      paymentMethod: paymentMethod,
    });

    setPaymentModalOpen(false);
    refreshList();

    if (window.confirm('Pagamento registrado com sucesso e Recibo gerado! Deseja visualizar o recibo para impressão/envio no WhatsApp?')) {
      onNavigate(`/admin/recibos?receiptId=${receipt.id}`);
    }
  };

  const filteredSales = sales.filter(s => {
    if (statusFilter !== 'todos' && s.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        s.saleNumber.toLowerCase().includes(q) ||
        s.customerCompany.toLowerCase().includes(q) ||
        s.customerName.toLowerCase().includes(q) ||
        s.seller.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getStatusBadge = (status: SaleStatus) => {
    switch (status) {
      case 'pago':
        return <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full text-[10px]">Totalmente Pago</span>;
      case 'parcialmente_pago':
        return <span className="bg-amber-100 text-amber-800 font-bold px-2.5 py-0.5 rounded-full text-[10px]">Parcialmente Pago</span>;
      case 'aguardando_pagamento':
        return <span className="bg-blue-100 text-blue-800 font-bold px-2.5 py-0.5 rounded-full text-[10px]">Aguardando Pgto</span>;
      default:
        return <span className="bg-slate-100 text-slate-700 font-bold px-2.5 py-0.5 rounded-full text-[10px]">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Controle de Vendas & Faturamento
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Acompanhe pedidos fechados, faturamento contratado, entradas em caixa e saldo pendente.
          </p>
        </div>

        <button
          onClick={() => onNavigate('/admin/crm')}
          className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-xs transition"
        >
          <Plus className="w-4 h-4" />
          <span>Nova Venda via CRM</span>
        </button>
      </div>

      {/* Filter and Search */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          <input
            type="text"
            placeholder="Buscar por nº da venda, empresa ou vendedor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="text-xs py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl font-medium"
        >
          <option value="todos">Todos os Status de Pagamento</option>
          <option value="pago">Quitado (Pago)</option>
          <option value="parcialmente_pago">Parcialmente Pago</option>
          <option value="aguardando_pagamento">Aguardando Pagamento</option>
        </select>
      </div>

      {/* Sales Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-5">Nº Venda & Data</th>
                <th className="py-3.5 px-5">Cliente / Empresa</th>
                <th className="py-3.5 px-5">Total Venda</th>
                <th className="py-3.5 px-5">Valor Recebido</th>
                <th className="py-3.5 px-5">Saldo a Receber</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSales.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    Nenhuma venda encontrada.
                  </td>
                </tr>
              ) : (
                filteredSales.map((sale) => (
                  <tr key={sale.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3.5 px-5">
                      <div className="font-mono font-bold text-slate-900">{sale.saleNumber}</div>
                      <div className="text-[10px] text-slate-400">{formatDate(sale.date)}</div>
                    </td>

                    <td className="py-3.5 px-5">
                      <div className="font-bold text-slate-900">{sale.customerCompany}</div>
                      <div className="text-[11px] text-slate-500">{sale.seller}</div>
                    </td>

                    <td className="py-3.5 px-5 font-mono font-black text-slate-900 text-sm">
                      {formatCurrency(sale.total)}
                    </td>

                    <td className="py-3.5 px-5 font-mono font-bold text-emerald-700">
                      {formatCurrency(sale.paidAmount || 0)}
                    </td>

                    <td className="py-3.5 px-5 font-mono font-bold text-amber-700">
                      {formatCurrency(sale.pendingAmount || 0)}
                    </td>

                    <td className="py-3.5 px-5">
                      {getStatusBadge(sale.status)}
                    </td>

                    <td className="py-3.5 px-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {sale.pendingAmount > 0 && (
                          <button
                            onClick={() => handleRegisterPayment(sale)}
                            className="px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-[11px] flex items-center gap-1 transition"
                            title="Registrar entrada de pagamento"
                          >
                            <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Dar Baixa</span>
                          </button>
                        )}

                        <button
                          onClick={() => onNavigate(`/admin/recibos?saleId=${sale.id}`)}
                          className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-[11px] flex items-center gap-1 transition"
                          title="Emitir recibo para este pedido"
                        >
                          <ReceiptIcon className="w-3.5 h-3.5 text-amber-600" />
                          <span>Recibo</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Register Payment */}
      {paymentModalOpen && selectedSale && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-black text-slate-900">Registrar Entrada de Pagamento</h3>
                <p className="text-xs text-slate-500">Venda {selectedSale.saleNumber} — {selectedSale.customerCompany}</p>
              </div>
              <button onClick={() => setPaymentModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmPayment} className="space-y-4">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-500">Valor Total da Venda:</span>
                  <span className="font-mono font-bold text-slate-900">{formatCurrency(selectedSale.total)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Já Recebido Anteriormente:</span>
                  <span className="font-mono font-bold text-emerald-700">{formatCurrency(selectedSale.paidAmount)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-1 font-bold">
                  <span className="text-slate-800">Saldo Pendente:</span>
                  <span className="font-mono text-amber-700">{formatCurrency(selectedSale.pendingAmount)}</span>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                  Valor Deste Pagamento (R$) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  className="w-full text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                  Forma de Pagamento
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  <option value="Pix Instantâneo">Pix Instantâneo</option>
                  <option value="Boleto Bancário Faturado">Boleto Bancário Faturado</option>
                  <option value="Transferência Bancária (TED)">Transferência Bancária (TED)</option>
                  <option value="Cartão de Crédito">Cartão de Crédito</option>
                  <option value="Dinheiro em Espécie">Dinheiro em Espécie</option>
                </select>
              </div>

              <div className="text-[11px] text-slate-500 bg-amber-50 p-2.5 rounded-xl border border-amber-200">
                ✨ Um Recibo Digital oficial será gerado automaticamente para impressão ou envio no WhatsApp.
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-xs"
                >
                  Confirmar & Gerar Recibo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
