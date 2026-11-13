import React, { forwardRef } from 'react';
import { Receipt, CompanySettings } from '../../types';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

interface ReceiptDocumentProps {
  receipt: Receipt;
  company: CompanySettings;
  format?: 'A4' | 'A5';
}

export const ReceiptDocument = forwardRef<HTMLDivElement, ReceiptDocumentProps>(({
  receipt,
  company,
  format = 'A4'
}, ref) => {
  const isA5 = format === 'A5';

  return (
    <div
      ref={ref}
      id="receipt-print-area"
      className={`bg-white text-slate-900 border border-slate-300 shadow-xl mx-auto relative print:border-0 print:shadow-none font-sans ${
        isA5
          ? 'w-[148mm] min-h-[210mm] p-6 text-[11px]'
          : 'w-[210mm] min-h-[297mm] p-10 text-[13px]'
      }`}
      style={{
        boxSizing: 'border-box',
      }}
    >
      {/* Subtle security background watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
        <span className="text-7xl font-black uppercase tracking-widest text-[#0B192C] rotate-[-30deg]">
          LOUZADA UNIFORMES
        </span>
      </div>

      <div className="relative z-10 flex flex-col justify-between h-full space-y-6">
        {/* Top Header */}
        <div>
          <div className="flex items-start justify-between border-b-2 border-[#0B192C] pb-4">
            {/* Company Info */}
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#0B192C] text-amber-400 font-extrabold text-2xl flex items-center justify-center shrink-0 shadow-sm">
                L
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h1 className="text-xl font-black uppercase tracking-tight text-[#0B192C]">
                    {company.name}
                  </h1>
                  <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">
                    CONFECÇÃO
                  </span>
                </div>
                <div className="text-[11px] text-slate-600 font-medium">
                  {company.legalName}
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  CNPJ: {company.cnpj} | I.E: {company.ie}
                </div>
                <div className="text-[10px] text-slate-500">
                  {company.address}, {company.neighborhood} — {company.city}/{company.state}
                </div>
                <div className="text-[10px] text-slate-500">
                  Fone: {company.phone} | WhatsApp: {company.whatsapp} | {company.email}
                </div>
              </div>
            </div>

            {/* Receipt Number & Value Box */}
            <div className="text-right shrink-0">
              <div className="inline-block bg-slate-900 text-white px-3.5 py-1 rounded-md text-xs font-mono font-bold tracking-wider">
                {receipt.receiptNumber}
              </div>
              <div className="mt-2.5 bg-amber-50 border-2 border-amber-500/40 rounded-xl px-4 py-2 text-right">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">
                  Valor Recebido
                </span>
                <span className="text-xl font-black text-[#0B192C] font-mono tracking-tight">
                  {formatCurrency(receipt.amount)}
                </span>
              </div>
              <div className="text-[10px] text-slate-500 mt-1">
                Formato: <strong className="text-slate-800">{format}</strong>
              </div>
            </div>
          </div>

          {/* Title Banner */}
          <div className="mt-4 bg-slate-100/90 rounded-lg py-1.5 px-4 flex items-center justify-between border border-slate-200">
            <span className="font-extrabold uppercase tracking-wider text-xs text-slate-800">
              RECIBO DE QUITAÇÃO COMERCIAL
            </span>
            <span className="text-[11px] font-semibold text-slate-600">
              Emissão: {formatDate(receipt.issueDate)}
            </span>
          </div>
        </div>

        {/* Core Receipt Statement */}
        <div className="space-y-4 my-auto bg-slate-50/60 p-5 rounded-2xl border border-slate-200/80">
          {/* Statement Paragraph */}
          <p className="leading-relaxed text-slate-800 text-justify">
            Recebemos de <strong className="text-slate-950 font-bold">{receipt.payerName || '___________________________'}</strong>
            {receipt.payerDocument && (
              <span>, inscrito(a) sob o CPF/CNPJ nº <strong className="font-mono text-slate-900">{receipt.payerDocument}</strong></span>
            )}
            {receipt.address && (
              <span>, estabelecido(a) em <strong className="text-slate-800">{receipt.address}</strong></span>
            )}, a quantia líquida e certa de{' '}
            <strong className="text-[#0B192C] bg-amber-100/70 px-1 py-0.5 rounded font-mono font-bold">
              {formatCurrency(receipt.amount)}
            </strong>{' '}
            (<em>{receipt.amountInWords || '________________________________________________'}</em>),
            referente a:
          </p>

          {/* Description Box */}
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
            <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
              Discriminação do Pagamento:
            </span>
            <p className="font-medium text-slate-800 leading-normal">
              {receipt.description || 'Fornecimento de uniformes profissionais confeccionados sob encomenda.'}
            </p>
            {receipt.saleNumber && (
              <div className="mt-2 pt-2 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-500 font-mono">
                <span>Venda Vinculada: <strong>{receipt.saleNumber}</strong></span>
                <span>•</span>
                <span>Forma: <strong>{receipt.paymentMethod}</strong></span>
              </div>
            )}
          </div>

          {/* Payment Method & Discharge */}
          <div className="grid grid-cols-2 gap-4 text-xs pt-1">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Forma de Pagamento:</span>
              <span className="font-semibold text-slate-800">{receipt.paymentMethod || 'Pix Instantâneo'}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Situação da Obrigação:</span>
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Valor devidamente adimplido
              </span>
            </div>
          </div>

          {receipt.notes && (
            <div className="text-[11px] text-slate-600 bg-amber-50/50 p-2.5 rounded-lg border border-amber-200/60">
              <strong className="text-amber-900">Observações: </strong>
              {receipt.notes}
            </div>
          )}

          <p className="text-[11px] text-slate-500 text-justify italic pt-2">
            Pelo presente, damos plena, geral e irrevogável quitação da quantia acima recebida para os devidos fins de direito.
          </p>
        </div>

        {/* Footer, Signatures & Date */}
        <div className="pt-4 border-t border-slate-200 space-y-6">
          <div className="flex items-end justify-between gap-6">
            <div className="text-left text-[11px] text-slate-500">
              <div>{company.city} - {company.state}, {formatDate(receipt.issueDate)}</div>
              <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>Documento emitido pelo sistema Louzada Uniformes</span>
              </div>
            </div>

            {/* Signature Area */}
            <div className="text-center min-w-[200px]">
              <div className="border-b-2 border-slate-400 pb-1 mb-1 font-serif italic text-base text-slate-800">
                {receipt.signature || receipt.receivedBy || company.name}
              </div>
              <div className="font-bold text-xs text-slate-900">
                {receipt.receivedBy || 'Representante Autorizado'}
              </div>
              <div className="text-[10px] text-slate-500">
                {company.legalName}
              </div>
            </div>
          </div>

          <div className="text-[9px] text-slate-400 text-center border-t border-slate-100 pt-2">
            {company.receiptFooterNote}
          </div>
        </div>
      </div>
    </div>
  );
});

ReceiptDocument.displayName = 'ReceiptDocument';
