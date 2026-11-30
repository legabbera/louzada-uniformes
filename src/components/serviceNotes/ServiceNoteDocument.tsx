import React, { forwardRef } from 'react';
import { ServiceNote } from '../../types';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Image as ImageIcon } from 'lucide-react';

interface ServiceNoteDocumentProps {
  note: ServiceNote;
  format?: 'A4' | 'A5';
  onLogoUpload?: (dataUrl: string) => void;
  isEditable?: boolean;
}

export const ServiceNoteDocument = forwardRef<HTMLDivElement, ServiceNoteDocumentProps>(({
  note,
  format = 'A4',
  onLogoUpload,
  isEditable = false,
}, ref) => {
  const isA5 = format === 'A5';
  const company = note.companyInfo;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onLogoUpload) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          onLogoUpload(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Generate blank filler rows so the service note has the authentic structured height
  const minimumRows = isA5 ? 12 : 18;
  const currentItemCount = note.items.length + (note.specialNotes ? 2 : 0);
  const blankRowsCount = Math.max(0, minimumRows - currentItemCount);

  return (
    <div
      ref={ref}
      id="service-note-print-area"
      className={`bg-white text-slate-900 border-2 border-slate-900 shadow-xl mx-auto print:border-2 print:border-slate-900 print:shadow-none font-sans select-text ${
        isA5
          ? 'w-[148mm] min-h-[210mm] p-4 text-[10px]'
          : 'w-[210mm] min-h-[297mm] p-6 text-[12px]'
      }`}
      style={{
        boxSizing: 'border-box',
      }}
    >
      {/* 1. CABEÇALHO COM LOGO QUADRADA E DADOS DA EMPRESA */}
      <div className="border-2 border-slate-900 flex flex-row">
        
        {/* Espaço para a Logo em Formato Quadrado (conforme solicitado pelo usuário) */}
        <div className={`border-r-2 border-slate-900 flex flex-col items-center justify-center p-2 relative bg-slate-50/50 ${
          isA5 ? 'w-24 h-24' : 'w-32 h-32'
        } shrink-0`}>
          {company.logoUrl ? (
            <img
              src={company.logoUrl}
              alt="Logo da Empresa"
              className="w-full h-full object-contain aspect-square"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-1 border-2 border-dashed border-slate-300 w-full h-full rounded bg-white">
              <ImageIcon className={`${isA5 ? 'w-5 h-5' : 'w-8 h-8'} text-slate-400 mb-1`} />
              <span className="text-[9px] font-bold text-slate-500 uppercase leading-tight">
                Logo Quadrada
              </span>
              <span className="text-[7px] text-slate-400 mt-0.5">(1:1)</span>
            </div>
          )}

          {isEditable && (
            <label className="absolute inset-0 bg-black/40 text-white flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer text-[10px] font-bold text-center p-1 rounded">
              Alterar Logo
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          )}
        </div>

        {/* Dados da Empresa (Editáveis para enviar depois) */}
        <div className="flex-1 p-2.5 flex flex-col justify-between">
          <div>
            <h1 className={`font-black text-rose-950 uppercase tracking-tight leading-tight ${
              isA5 ? 'text-xs' : 'text-sm'
            }`}>
              {company.activityDescription || 'Confecção de Uniformes, Roupas e Acessórios'}
            </h1>
            <div className="font-bold text-slate-800 mt-0.5">
              Tel / WhatsApp: {company.phones || '21 976295917'}
            </div>
            <div className="text-slate-700 text-[10px] leading-tight mt-0.5">
              <span>{company.website || 'www.louzadauniformes.com.br'}</span>
              <span className="mx-1">•</span>
              <span>{company.emails || 'contato@louzadauniformes.com.br'}</span>
            </div>
            <div className="text-slate-700 text-[10px] mt-0.5">
              CNPJ: <strong className="text-slate-900">{company.cnpj || '24.331.833/0001-01'}</strong>
            </div>
            <div className="text-slate-700 text-[9px] mt-0.5">
              {company.address || 'Rua 14, Lote 758, Quadra 26 - Aldeia da Prata'} — {company.cityStateZip || 'Itaboraí - RJ - CEP 24.858-036'}
            </div>
          </div>

          {/* Badge ORÇ / NOTA DE SERVIÇO */}
          <div className="flex items-center justify-between border-t border-slate-300 pt-1 mt-1">
            <span className="text-[10px] text-slate-500 font-semibold">
              Nota de Prestação de Serviços & Uniformes
            </span>
            <div className="border-2 border-slate-900 px-3 py-0.5 bg-slate-100 font-black text-rose-950 text-xs tracking-wider">
              {company.badgeTitle || 'ORÇ'} Nº {note.noteNumber}
            </div>
          </div>
        </div>
      </div>

      {/* 2. DADOS DO CLIENTE & DADOS DA NOTA (GRID IDÊNTICO À IMAGEM) */}
      <div className="border-x-2 border-b-2 border-slate-900 bg-white">
        {/* Linha 1: CLIENTE & DATA */}
        <div className="flex border-b border-slate-800">
          <div className="flex-1 flex px-2 py-1 items-center border-r border-slate-800">
            <span className="font-bold uppercase tracking-wider text-[10px] w-20 shrink-0 text-slate-800">
              CLIENTE:
            </span>
            <span className="font-bold text-slate-950 text-[11px] truncate">
              {note.clientName || 'Gardem proposta'}
            </span>
          </div>
          <div className="w-48 flex px-2 py-1 items-center shrink-0">
            <span className="font-bold uppercase tracking-wider text-[10px] w-14 shrink-0 text-slate-800">
              DATA:
            </span>
            <span className="font-semibold text-slate-950 text-[11px]">
              {formatDate(note.issueDate)}
            </span>
          </div>
        </div>

        {/* Linha 2: CNPJ & INSC */}
        <div className="flex border-b border-slate-800">
          <div className="flex-1 flex px-2 py-1 items-center border-r border-slate-800">
            <span className="font-bold uppercase tracking-wider text-[10px] w-20 shrink-0 text-slate-800">
              CNPJ/CPF:
            </span>
            <span className="text-slate-900 font-mono text-[11px]">
              {note.clientCnpjCpf || '—'}
            </span>
          </div>
          <div className="w-48 flex px-2 py-1 items-center shrink-0">
            <span className="font-bold uppercase tracking-wider text-[10px] w-14 shrink-0 text-slate-800">
              INSC:
            </span>
            <span className="text-slate-900 text-[11px]">
              {note.clientIe || '—'}
            </span>
          </div>
        </div>

        {/* Linha 3: ENDEREÇO */}
        <div className="flex border-b border-slate-800 px-2 py-1 items-center">
          <span className="font-bold uppercase tracking-wider text-[10px] w-20 shrink-0 text-slate-800">
            END.:
          </span>
          <span className="text-slate-900 text-[11px] truncate">
            {note.clientAddress || '—'}
          </span>
        </div>

        {/* Linha 4: BAIRRO, CIDADE & CEP */}
        <div className="flex border-b border-slate-800">
          <div className="flex-1 flex px-2 py-1 items-center border-r border-slate-800">
            <span className="font-bold uppercase tracking-wider text-[10px] w-20 shrink-0 text-slate-800">
              BAIRRO:
            </span>
            <span className="text-slate-900 text-[11px] truncate">
              {note.clientNeighborhood || '—'}
            </span>
          </div>
          <div className="flex-1 flex px-2 py-1 items-center border-r border-slate-800">
            <span className="font-bold uppercase tracking-wider text-[10px] w-16 shrink-0 text-slate-800">
              CIDADE:
            </span>
            <span className="text-slate-900 text-[11px] truncate">
              {note.clientCity || 'Itaboraí'} - {note.clientState || 'RJ'}
            </span>
          </div>
          <div className="w-36 flex px-2 py-1 items-center shrink-0">
            <span className="font-bold uppercase tracking-wider text-[10px] w-12 shrink-0 text-slate-800">
              CEP:
            </span>
            <span className="text-slate-900 font-mono text-[11px]">
              {note.clientZipCode || '—'}
            </span>
          </div>
        </div>

        {/* Linha 5: TEL & FORMA PGT */}
        <div className="flex">
          <div className="flex-1 flex px-2 py-1 items-center border-r border-slate-800">
            <span className="font-bold uppercase tracking-wider text-[10px] w-20 shrink-0 text-slate-800">
              TEL:
            </span>
            <span className="text-slate-900 font-semibold text-[11px]">
              {note.clientPhone || note.clientWhatsapp || '—'}
            </span>
          </div>
          <div className="flex-1 flex px-2 py-1 items-center">
            <span className="font-bold uppercase tracking-wider text-[10px] w-24 shrink-0 text-slate-800">
              FORMA PGT:
            </span>
            <span className="text-slate-950 font-bold text-[11px] truncate">
              {note.paymentMethodAndTerms || 'À vista / 50% entrada e 50% entrega'}
            </span>
          </div>
        </div>
      </div>

      {/* 3. TABELA DE PRODUTOS E SERVIÇOS (COM LINHAS DE GRADE CLÁSSICAS) */}
      <div className="border-x-2 border-b-2 border-slate-900 bg-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-slate-900 bg-slate-100 font-black text-slate-900 text-[10px] uppercase">
              <th className="border-r-2 border-slate-900 py-1.5 px-2 text-center w-12">
                ITEM
              </th>
              <th className="border-r-2 border-slate-900 py-1.5 px-3">
                PRODUTOS / DESCRIÇÃO DOS SERVIÇOS
              </th>
              <th className="border-r-2 border-slate-900 py-1.5 px-2 text-right w-24">
                PREÇO UNIT.
              </th>
              <th className="py-1.5 px-2 text-right w-28">
                TOTAL R$
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-[11px]">
            {note.items.map((item, index) => (
              <tr key={item.id || index} className="hover:bg-slate-50/50">
                {/* Coluna ITEM */}
                <td className="border-r-2 border-slate-900 py-1 px-2 text-center font-bold text-slate-800 align-middle">
                  {item.quantity > 0 ? item.quantity : item.itemNumber || index + 1}
                </td>

                {/* Coluna PRODUTOS */}
                <td className="border-r-2 border-slate-900 py-1 px-3 align-middle">
                  <div className="flex flex-col">
                    {item.categoryOrGender && (
                      <span className="text-[9px] font-bold text-rose-900 uppercase tracking-wider">
                        {item.categoryOrGender}
                      </span>
                    )}
                    <span className="font-semibold text-slate-950">
                      {item.description}
                      {item.size && (
                        <span className="ml-1.5 font-bold uppercase text-slate-700 bg-slate-100 px-1 py-0.2 rounded text-[10px]">
                          [{item.size}]
                        </span>
                      )}
                    </span>
                    {item.notes && (
                      <span className="text-[10px] text-rose-800 font-semibold italic">
                        {item.notes}
                      </span>
                    )}
                  </div>
                </td>

                {/* Coluna PREÇO UNITÁRIO */}
                <td className="border-r-2 border-slate-900 py-1 px-2 text-right font-mono text-slate-800 align-middle">
                  {item.unitPrice > 0 ? formatCurrency(item.unitPrice) : 'R$  —'}
                </td>

                {/* Coluna TOTAL */}
                <td className="py-1 px-2 text-right font-mono font-bold text-slate-950 align-middle">
                  {item.total > 0 ? formatCurrency(item.total) : 'R$  —'}
                </td>
              </tr>
            ))}

            {/* Linhas de Observações Especiais (Ex: "bordado bolso / mais bordado 7,00 cada") */}
            {note.specialNotes && (
              <tr className="bg-rose-50/30">
                <td className="border-r-2 border-slate-900 py-1.5 px-2 text-center font-bold text-rose-800">
                  *
                </td>
                <td className="border-r-2 border-slate-900 py-1.5 px-3 font-bold text-rose-900 whitespace-pre-line text-[11px]" colSpan={1}>
                  {note.specialNotes}
                </td>
                <td className="border-r-2 border-slate-900 py-1.5 px-2 text-right"></td>
                <td className="py-1.5 px-2 text-right"></td>
              </tr>
            )}

            {/* Linhas em Branco Estruturadas (Padrão da Folha de Nota) */}
            {Array.from({ length: blankRowsCount }).map((_, bIdx) => (
              <tr key={`blank-${bIdx}`} className="h-6">
                <td className="border-r-2 border-slate-900 py-1 px-2"></td>
                <td className="border-r-2 border-slate-900 py-1 px-3"></td>
                <td className="border-r-2 border-slate-900 py-1 px-2"></td>
                <td className="py-1 px-2"></td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-slate-900 bg-slate-50 font-black">
              <td colSpan={2} className="border-r-2 border-slate-900 py-2 px-3 text-right uppercase text-[11px] text-slate-700">
                TOTAL GERAL:
              </td>
              <td colSpan={2} className="py-2 px-3 text-right font-mono text-sm text-slate-950 bg-amber-50/70 border-t-2 border-slate-900">
                {formatCurrency(note.total)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* 4. ASSINATURAS E RESPONSÁVEIS NO RODAPÉ */}
      <div className="border-x-2 border-b-2 border-slate-900 p-4 bg-white mt-0">
        <div className="grid grid-cols-2 gap-8 pt-3 text-center">
          {/* Assinatura Vendedor */}
          <div className="flex flex-col items-center">
            <div className="w-48 border-b-2 border-slate-800 pb-1 font-bold text-slate-900 text-xs uppercase">
              {note.sellerName || 'FC Louzada'}
            </div>
            <span className="text-[10px] font-black uppercase text-slate-600 mt-1 tracking-widest">
              VENDEDOR / CONSULTOR
            </span>
          </div>

          {/* Assinatura Cliente / Compras */}
          <div className="flex flex-col items-center">
            <div className="w-48 border-b-2 border-slate-800 pb-1 font-bold text-slate-900 text-xs uppercase">
              {note.buyerName || 'Vemont'}
            </div>
            <span className="text-[10px] font-black uppercase text-slate-600 mt-1 tracking-widest">
              {note.buyerRole || 'COMPRAS / ACEITE DO CLIENTE'}
            </span>
          </div>
        </div>

        <div className="text-center text-[9px] text-slate-500 mt-3 pt-2 border-t border-slate-200">
          Nota gerada eletronicamente pela Louzada Uniformes • Válida para conferência, aprovação e ordem de produção
        </div>
      </div>
    </div>
  );
});

ServiceNoteDocument.displayName = 'ServiceNoteDocument';
