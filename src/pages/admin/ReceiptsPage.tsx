import React, { useState, useRef, useEffect } from 'react';
import { 
  Receipt as ReceiptIcon, Plus, Printer, Download, MessageCircle, 
  Eye, Edit2, Trash2, X, Check, FileText, ArrowLeft, Building2,
  Calendar, DollarSign, ShieldCheck, Sparkles
} from 'lucide-react';
import { store } from '../../services/store';
import { Receipt, Sale, Customer } from '../../types';
import { formatCurrency, formatDate, buildWhatsAppLink } from '../../utils/formatters';
import { valorPorExtenso } from '../../utils/numberToWords';
import { ReceiptDocument } from '../../components/receipts/ReceiptDocument';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface ReceiptsPageProps {
  onNavigate: (path: string) => void;
  initialReceiptId?: string | null;
  initialSaleId?: string | null;
}

export const ReceiptsPage: React.FC<ReceiptsPageProps> = ({
  onNavigate,
  initialReceiptId,
  initialSaleId,
}) => {
  const [receipts, setReceipts] = useState<Receipt[]>(() => store.getReceipts());
  const [selectedReceipt, setSelectedReceipt] = useState<Receipt | null>(() => {
    if (initialReceiptId) return store.getReceiptById(initialReceiptId) || null;
    return store.getReceipts()[0] || null;
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activeFormat, setActiveFormat] = useState<'A4' | 'A5'>('A4');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const printRef = useRef<HTMLDivElement>(null);
  const company = store.getCompanySettings();
  const sales = store.getSales();
  const customers = store.getCustomers();

  // Form State
  const [formData, setFormData] = useState({
    receiptNumber: '',
    issueDate: new Date().toISOString().split('T')[0],
    payerName: '',
    payerDocument: '',
    address: '',
    amount: '',
    amountInWords: '',
    description: '',
    referenceSaleId: '',
    paymentMethod: 'Pix Instantâneo',
    receivedBy: 'Roberto Louzada - Louzada Uniformes',
    signature: 'Roberto Louzada',
    notes: '',
    format: 'A4' as 'A4' | 'A5',
  });

  // Handle initial sale import if requested
  useEffect(() => {
    if (initialSaleId) {
      const sale = store.getSaleById(initialSaleId);
      if (sale) {
        handleImportSale(sale);
      }
    }
  }, [initialSaleId]);

  const refreshList = () => {
    setReceipts(store.getReceipts());
  };

  const handleAmountChange = (val: string) => {
    const num = parseFloat(val) || 0;
    setFormData(prev => ({
      ...prev,
      amount: val,
      amountInWords: num > 0 ? valorPorExtenso(num) : '',
    }));
  };

  const handleImportSale = (sale: Sale) => {
    const cust = store.getCustomerById(sale.customerId);
    const amt = sale.pendingAmount > 0 ? sale.pendingAmount : sale.total;
    setFormData({
      receiptNumber: store.getNextReceiptNumber(),
      issueDate: new Date().toISOString().split('T')[0],
      payerName: sale.customerCompany || sale.customerName,
      payerDocument: sale.customerDocument,
      address: cust ? `${cust.address.street}, ${cust.address.number} - ${cust.address.city}/${cust.address.state}` : '',
      amount: amt.toString(),
      amountInWords: valorPorExtenso(amt),
      description: `Pagamento referente ao fornecimento de uniformes profissionais (Venda nº ${sale.saleNumber}).`,
      referenceSaleId: sale.id,
      paymentMethod: sale.paymentMethod === 'pix' ? 'Pix Instantâneo' : 'Boleto Bancário',
      receivedBy: 'Roberto Louzada - Louzada Uniformes',
      signature: 'Roberto Louzada',
      notes: 'Quitação conforme condições negociadas.',
      format: activeFormat,
    });
    setIsFormOpen(true);
  };

  const handleOpenNew = () => {
    setFormData({
      receiptNumber: store.getNextReceiptNumber(),
      issueDate: new Date().toISOString().split('T')[0],
      payerName: '',
      payerDocument: '',
      address: '',
      amount: '1500',
      amountInWords: valorPorExtenso(1500),
      description: 'Fornecimento de uniformes profissionais confeccionados sob encomenda.',
      referenceSaleId: '',
      paymentMethod: 'Pix Instantâneo',
      receivedBy: 'Roberto Louzada - Louzada Uniformes',
      signature: 'Roberto Louzada',
      notes: '',
      format: activeFormat,
    });
    setIsFormOpen(true);
  };

  const handleSaveReceipt = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(formData.amount) || 0;

    const saved = store.saveReceipt({
      receiptNumber: formData.receiptNumber,
      issueDate: formData.issueDate,
      payerName: formData.payerName,
      payerDocument: formData.payerDocument,
      address: formData.address,
      amount: amt,
      amountInWords: formData.amountInWords || valorPorExtenso(amt),
      description: formData.description,
      referenceSaleId: formData.referenceSaleId || undefined,
      paymentMethod: formData.paymentMethod,
      receivedBy: formData.receivedBy,
      signature: formData.signature,
      notes: formData.notes,
      format: activeFormat,
    });

    setIsFormOpen(false);
    refreshList();
    setSelectedReceipt(saved);
  };

  // 10.2 PDF Download using jsPDF + html2canvas
  const handleDownloadPdf = async () => {
    if (!printRef.current || !selectedReceipt) return;

    try {
      setIsGeneratingPdf(true);
      const canvas = await html2canvas(printRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const isA5 = activeFormat === 'A5';

      // Dimensions in mm
      const pdf = new jsPDF({
        orientation: isA5 ? 'portrait' : 'portrait',
        unit: 'mm',
        format: isA5 ? 'a5' : 'a4',
      });

      const pdfWidth = isA5 ? 148 : 210;
      const pdfHeight = isA5 ? 210 : 297;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Recibo-${selectedReceipt.receiptNumber}-${selectedReceipt.payerName.slice(0, 15)}.pdf`);
    } catch (e) {
      console.error('Erro ao gerar PDF:', e);
      alert('Não foi possível gerar o PDF. Você também pode utilizar o botão "Imprimir".');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // 10.3 Native Print dialog
  const handlePrint = () => {
    window.print();
  };

  // 10.4 WhatsApp Share
  const handleShareWhatsApp = () => {
    if (!selectedReceipt) return;
    const msg = `Olá ${selectedReceipt.payerName}!\n\n` +
      `Confirmamos o recebimento e emitimos o seu *Recibo Oficial Louzada Uniformes*:\n\n` +
      `📄 *Recibo Nº:* ${selectedReceipt.receiptNumber}\n` +
      `💰 *Valor:* ${formatCurrency(selectedReceipt.amount)} (${selectedReceipt.amountInWords})\n` +
      `🗓️ *Data:* ${formatDate(selectedReceipt.issueDate)}\n` +
      `📝 *Referência:* ${selectedReceipt.description}\n` +
      `💳 *Forma:* ${selectedReceipt.paymentMethod}\n\n` +
      `Agradecemos pela parceria! Qualquer dúvida estamos à disposição.`;

    const url = buildWhatsAppLink(company.whatsapp, msg);
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 no-print">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Emissão de Recibos Digitais (A4 & A5)
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Geração de recibos comerciais com numeração sequencial, valor por extenso e compartilhamento instantâneo.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleOpenNew}
            className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-xs transition"
          >
            <Plus className="w-4 h-4" />
            <span>Emitir Novo Recibo</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Receipts History List (no-print) */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-5 border border-slate-200 shadow-card space-y-4 no-print">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-xs uppercase tracking-wider text-slate-700">
              Recibos Emitidos ({receipts.length})
            </h3>
            <span className="text-[10px] text-slate-400">Clique para visualizar</span>
          </div>

          <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
            {receipts.map((rec) => {
              const isSelected = selectedReceipt?.id === rec.id;
              return (
                <div
                  key={rec.id}
                  onClick={() => {
                    setSelectedReceipt(rec);
                    setActiveFormat(rec.format || 'A4');
                  }}
                  className={`p-3.5 rounded-2xl border transition cursor-pointer text-xs space-y-1.5 ${
                    isSelected
                      ? 'bg-amber-50/80 border-amber-400 shadow-xs'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-slate-900">{rec.receiptNumber}</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700">
                      {rec.format || 'A4'}
                    </span>
                  </div>

                  <div className="font-bold text-slate-800 truncate">
                    {rec.payerName}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="font-mono font-black text-slate-950">
                      {formatCurrency(rec.amount)}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {formatDate(rec.issueDate)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Live Document Preview & Actions */}
        <div className="lg:col-span-8 space-y-4">
          {/* Action Toolbar */}
          <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-3 no-print">
            {/* Format Toggle A4 / A5 */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setActiveFormat('A4')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                  activeFormat === 'A4'
                    ? 'bg-[#0B192C] text-amber-400 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                📄 Formato A4 (210x297mm)
              </button>
              <button
                onClick={() => setActiveFormat('A5')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                  activeFormat === 'A5'
                    ? 'bg-[#0B192C] text-amber-400 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                📑 Formato A5 (148x210mm)
              </button>
            </div>

            {/* Document Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition"
                title="Imprimir com configurações A4/A5"
              >
                <Printer className="w-3.5 h-3.5 text-slate-600" />
                <span>Imprimir</span>
              </button>

              <button
                onClick={handleDownloadPdf}
                disabled={isGeneratingPdf}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0B192C] hover:bg-slate-800 text-amber-400 text-xs font-bold transition shadow-xs disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isGeneratingPdf ? 'Gerando...' : 'Baixar PDF'}</span>
              </button>

              <button
                onClick={handleShareWhatsApp}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition shadow-xs"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Document Renderer Container */}
          {selectedReceipt ? (
            <div className="bg-slate-200/70 p-4 sm:p-8 rounded-3xl overflow-x-auto flex justify-center border border-slate-300/80">
              <ReceiptDocument
                ref={printRef}
                receipt={{ ...selectedReceipt, format: activeFormat }}
                company={company}
                format={activeFormat}
              />
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center text-slate-400 border border-slate-200">
              Selecione um recibo ou clique em "Emitir Novo Recibo".
            </div>
          )}
        </div>
      </div>

      {/* Modal: Create New Receipt */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-black text-slate-900">Emissão de Recibo Oficial</h3>
                <p className="text-xs text-slate-500">Preencha os campos para gerar o documento com numeração única</p>
              </div>
              <button onClick={() => setIsFormOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick import from existing sale */}
            {sales.length > 0 && (
              <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200 text-xs">
                <span className="font-bold text-amber-900 block mb-1">
                  Importar dados de uma venda existente:
                </span>
                <select
                  onChange={(e) => {
                    const s = sales.find(sl => sl.id === e.target.value);
                    if (s) handleImportSale(s);
                  }}
                  className="w-full text-xs p-2 bg-white border border-amber-300 rounded-xl"
                  defaultValue=""
                >
                  <option value="" disabled>Selecione uma venda para autopreencher</option>
                  {sales.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.saleNumber} — {s.customerCompany} ({formatCurrency(s.total)})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <form onSubmit={handleSaveReceipt} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Nº do Recibo</label>
                  <input
                    type="text"
                    required
                    value={formData.receiptNumber}
                    onChange={(e) => setFormData({ ...formData, receiptNumber: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Data de Emissão</label>
                  <input
                    type="date"
                    required
                    value={formData.issueDate}
                    onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Nome do Pagador / Empresa *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Restaurante Sabor & Arte Ltda"
                  value={formData.payerName}
                  onChange={(e) => setFormData({ ...formData, payerName: e.target.value })}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">CPF ou CNPJ</label>
                  <input
                    type="text"
                    placeholder="00.000.000/0000-00"
                    value={formData.payerDocument}
                    onChange={(e) => setFormData({ ...formData, payerDocument: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Forma de Pagamento</label>
                  <select
                    value={formData.paymentMethod}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  >
                    <option value="Pix Instantâneo">Pix Instantâneo</option>
                    <option value="Boleto Bancário">Boleto Bancário</option>
                    <option value="Transferência Bancária">Transferência Bancária (TED)</option>
                    <option value="Cartão de Crédito">Cartão de Crédito</option>
                    <option value="Dinheiro">Dinheiro</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Endereço do Pagador</label>
                <input
                  type="text"
                  placeholder="Rua, número, bairro, cidade/UF"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              {/* Amount and Auto Words */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-2">
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-1">
                    <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Valor (R$) *</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={formData.amount}
                      onChange={(e) => handleAmountChange(e.target.value)}
                      className="w-full text-sm p-2 bg-white border border-slate-300 rounded-xl font-mono font-bold text-slate-900"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Valor por Extenso (Auto)</label>
                    <input
                      type="text"
                      readOnly
                      value={formData.amountInWords}
                      className="w-full text-xs p-2 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 font-medium italic"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Discriminação do Pagamento *</label>
                <textarea
                  rows={2}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Nome do Recebedor</label>
                  <input
                    type="text"
                    value={formData.receivedBy}
                    onChange={(e) => setFormData({ ...formData, receivedBy: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Assinatura no Documento</label>
                  <input
                    type="text"
                    value={formData.signature}
                    onChange={(e) => setFormData({ ...formData, signature: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-serif italic"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-xs"
                >
                  Salvar e Gerar Documento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
