import React, { useState, useRef, useEffect } from 'react';
import {
  FileText, Plus, Printer, Download, MessageCircle,
  Edit2, Trash2, Copy, Search, CheckCircle2, Smartphone, ArrowLeft
} from 'lucide-react';
import { store } from '../../services/store';
import { ServiceNote } from '../../types';
import { formatCurrency, formatDate, cleanPhone } from '../../utils/formatters';
import { ServiceNoteDocument } from '../../components/serviceNotes/ServiceNoteDocument';
import { ServiceNoteModal } from '../../components/modals/ServiceNoteModal';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface ServiceNotesPageProps {
  onNavigate: (path: string) => void;
  initialNoteId?: string | null;
  openNewOnMount?: boolean;
}

export function buildServiceNoteWhatsAppMessage(note: ServiceNote): string {
  const itemsText = note.items
    .map((it, idx) => {
      const gender = it.categoryOrGender ? `[${it.categoryOrGender}] ` : '';
      const size = it.size ? ` (Tam: ${it.size.toUpperCase()})` : '';
      const priceStr = it.total > 0 ? formatCurrency(it.total) : 'Cortesia';
      return `${idx + 1}. ${it.quantity}x ${gender}${it.description}${size} — *${priceStr}*`;
    })
    .join('\n');

  const notesBlock = note.specialNotes ? `\n📌 *Observações:*\n${note.specialNotes}\n` : '';

  return (
    `*${note.companyInfo.badgeTitle || 'ORÇ'} Nº ${note.noteNumber} — ${note.companyInfo.activityDescription}*\n` +
    `📅 *Data:* ${formatDate(note.issueDate)}\n` +
    `👤 *Cliente:* ${note.clientName}\n` +
    (note.paymentMethodAndTerms ? `💳 *Forma Pgt:* ${note.paymentMethodAndTerms}\n` : '') +
    `\n📋 *Itens da Nota:*\n${itemsText}\n` +
    notesBlock +
    `\n💰 *TOTAL GERAL: ${formatCurrency(note.total)}*\n\n` +
    `👔 *Vendedor:* ${note.sellerName || 'Louzada Uniformes'}\n` +
    `📞 ${note.companyInfo.phones}`
  );
}

export function openServiceNoteWhatsApp(note: ServiceNote): void {
  const msg = buildServiceNoteWhatsAppMessage(note);
  const rawPhone = cleanPhone(note.clientWhatsapp || note.clientPhone || '');
  if (rawPhone.length >= 10) {
    const withCountry = rawPhone.startsWith('55') ? rawPhone : `55${rawPhone}`;
    window.open(`https://wa.me/${withCountry}?text=${encodeURIComponent(msg)}`, '_blank');
  } else {
    // Abre seletor de contatos do WhatsApp no celular/desktop
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  }
}

export const ServiceNotesPage: React.FC<ServiceNotesPageProps> = ({
  onNavigate,
  initialNoteId,
  openNewOnMount = false,
}) => {
  const [notes, setNotes] = useState<ServiceNote[]>(() => store.getServiceNotes());
  const [selectedNote, setSelectedNote] = useState<ServiceNote | null>(() => {
    if (initialNoteId) return store.getServiceNoteById(initialNoteId) || store.getServiceNotes()[0] || null;
    return store.getServiceNotes()[0] || null;
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFormat, setActiveFormat] = useState<'A4' | 'A5'>(() => selectedNote?.format || 'A4');
  const [isModalOpen, setIsModalOpen] = useState(openNewOnMount);
  const [noteToEdit, setNoteToEdit] = useState<ServiceNote | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialNoteId) {
      const found = store.getServiceNoteById(initialNoteId);
      if (found) {
        setSelectedNote(found);
        setActiveFormat(found.format || 'A4');
      }
    }
  }, [initialNoteId]);

  useEffect(() => {
    if (openNewOnMount) {
      setNoteToEdit(null);
      setIsModalOpen(true);
    }
  }, [openNewOnMount]);

  const refreshNotes = () => {
    const all = store.getServiceNotes();
    setNotes(all);
    return all;
  };

  const handleOpenNew = () => {
    setNoteToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (note: ServiceNote) => {
    setNoteToEdit(note);
    setIsModalOpen(true);
  };

  const handleSaveNote = (savedData: ServiceNote) => {
    const saved = store.saveServiceNote(savedData);
    refreshNotes();
    setSelectedNote(saved);
    setActiveFormat(saved.format || 'A4');
  };

  const handleDuplicate = (note: ServiceNote) => {
    const copy: Partial<ServiceNote> = {
      ...note,
      id: undefined,
      noteNumber: store.getNextServiceNoteNumber(),
      issueDate: new Date().toISOString().split('T')[0],
      clientName: `${note.clientName} (Cópia)`,
    };
    const created = store.saveServiceNote(copy);
    refreshNotes();
    setSelectedNote(created);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Deseja realmente excluir esta Nota de Serviço?')) {
      store.deleteServiceNote(id);
      const updated = refreshNotes();
      if (selectedNote?.id === id) {
        setSelectedNote(updated[0] || null);
      }
    }
  };

  const handleLogoUpdateInline = (dataUrl: string) => {
    if (!selectedNote) return;
    const updated = store.saveServiceNote({
      ...selectedNote,
      companyInfo: {
        ...selectedNote.companyInfo,
        logoUrl: dataUrl,
      },
    });
    refreshNotes();
    setSelectedNote(updated);
  };

  const handleDownloadPdf = async (targetFormat?: 'A4' | 'A5') => {
    const fmt = targetFormat || activeFormat;
    if (targetFormat && targetFormat !== activeFormat) {
      setActiveFormat(targetFormat);
      // Aguarda um frame para atualizar o DOM para A4/A5 antes de capturar
      await new Promise((r) => setTimeout(r, 120));
    }

    if (!printRef.current || !selectedNote) return;

    try {
      setIsGeneratingPdf(true);
      const canvas = await html2canvas(printRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const isA5 = fmt === 'A5';
      const pdfWidth = isA5 ? 148 : 210;
      const pdfHeight = isA5 ? 210 : 297;

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: isA5 ? 'a5' : 'a4',
      });

      const imgPropsHeight = (canvas.height * pdfWidth) / canvas.width;
      const finalHeight = Math.min(imgPropsHeight, pdfHeight);

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, finalHeight);
      const safeClient = selectedNote.clientName.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 20);
      pdf.save(`Nota_${selectedNote.noteNumber}_${safeClient}_${fmt}.pdf`);
    } catch (e) {
      console.error('Erro ao gerar PDF:', e);
      alert('Não foi possível gerar o PDF automaticamente. Utilize o botão "Imprimir" para salvar como PDF.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handlePrint = () => {
    // Injeta regra dinâmica @page para o formato selecionado (A4 ou A5)
    const styleId = 'dynamic-page-size-style';
    let styleEl = document.getElementById(styleId);
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }
    styleEl.innerHTML = `@media print { @page { size: ${activeFormat} portrait; margin: 5mm; } }`;
    window.print();
  };

  const filteredNotes = notes.filter((n) => {
    const q = searchTerm.toLowerCase();
    return (
      n.clientName.toLowerCase().includes(q) ||
      n.noteNumber.toLowerCase().includes(q) ||
      n.sellerName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Cabeçalho Mobile-First (Oculto na impressão) */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 no-print">
        <div>
          <button
            onClick={() => onNavigate('/admin')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar ao Dashboard</span>
          </button>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <FileText className="w-6 h-6 text-amber-600" />
            <span>Notas de Serviço & Orçamentos (A4 / A5)</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Emita pelo celular, envie pelo WhatsApp e imprima ou baixe em PDF nos formatos A4 e A5.
          </p>
        </div>

        <button
          onClick={handleOpenNew}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-sm rounded-2xl shadow-md transition active:scale-95"
        >
          <Plus className="w-5 h-5" />
          <span>Nova Nota de Serviço</span>
        </button>
      </div>

      {/* Layout Principal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Lista de Notas Emitidas (Esquerda - no-print) */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-card space-y-4 no-print">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-xs uppercase tracking-wider text-slate-700">
              Notas Emitidas ({notes.length})
            </h3>
            <span className="text-[11px] font-semibold text-amber-600 flex items-center gap-1">
              <Smartphone className="w-3.5 h-3.5" />
              Pronto p/ celular
            </span>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar cliente ou nº da nota..."
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-amber-500 bg-slate-50"
            />
          </div>

          <div className="space-y-2.5 max-h-[420px] lg:max-h-[650px] overflow-y-auto pr-1">
            {filteredNotes.map((note) => {
              const isSelected = selectedNote?.id === note.id;
              return (
                <div
                  key={note.id}
                  onClick={() => {
                    setSelectedNote(note);
                    setActiveFormat(note.format || 'A4');
                  }}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-amber-500 bg-amber-50/40 shadow-sm'
                      : 'border-slate-100 bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-xs font-black text-slate-900 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                      {note.noteNumber}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {formatDate(note.issueDate)}
                    </span>
                  </div>

                  <div className="font-bold text-sm text-slate-900 truncate">
                    {note.clientName}
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center justify-between mt-1">
                    <span>{note.items.length} itens • {note.sellerName}</span>
                    <strong className="text-sm font-black text-[#0B192C] font-mono">
                      {formatCurrency(note.total)}
                    </strong>
                  </div>

                  {/* Ações rápidas direto no card (ótimo para toque no celular) */}
                  <div className="flex items-center gap-1.5 mt-3 pt-2.5 border-t border-slate-200/80">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openServiceNoteWhatsApp(note);
                      }}
                      className="flex-1 py-1.5 px-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[11px] font-bold flex items-center justify-center gap-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenEdit(note);
                      }}
                      className="p-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl"
                      title="Editar"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDuplicate(note);
                      }}
                      className="p-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl"
                      title="Duplicar"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(note.id);
                      }}
                      className="p-1.5 bg-white hover:bg-rose-50 text-rose-600 border border-slate-200 rounded-xl"
                      title="Excluir"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}

            {filteredNotes.length === 0 && (
              <div className="text-center py-8 text-xs text-slate-500">
                Nenhuma nota encontrada. Clique em <strong>Nova Nota de Serviço</strong> para criar.
              </div>
            )}
          </div>
        </div>

        {/* Visualizador + Barra de Ações (Direita) */}
        <div className="lg:col-span-8 space-y-4">
          {selectedNote ? (
            <>
              {/* Barra de Ferramentas Mobile-First (WhatsApp, PDF A4, PDF A5, Imprimir) */}
              <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-card space-y-3 no-print">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  {/* Alternador A4 / A5 */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-600">Formato:</span>
                    <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                      <button
                        type="button"
                        onClick={() => setActiveFormat('A4')}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-black transition ${
                          activeFormat === 'A4'
                            ? 'bg-[#0B192C] text-amber-400 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        A4 (210×297mm)
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveFormat('A5')}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-black transition ${
                          activeFormat === 'A5'
                            ? 'bg-[#0B192C] text-amber-400 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        A5 (148×210mm)
                      </button>
                    </div>
                  </div>

                  {/* Botão Editar Dados/Logo */}
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(selectedNote)}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold transition"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Editar Nota / Logo / Empresa</span>
                  </button>
                </div>

                {/* Botões Principais de Envio e Impressão (Grandes para Celular) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => openServiceNoteWhatsApp(selectedNote)}
                    className="py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-xs sm:text-sm font-black shadow-sm flex items-center justify-center gap-2 transition active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enviar por WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    disabled={isGeneratingPdf}
                    onClick={() => handleDownloadPdf(activeFormat)}
                    className="py-3 px-4 bg-[#0B192C] hover:bg-slate-800 text-amber-400 rounded-2xl text-xs sm:text-sm font-black shadow-sm flex items-center justify-center gap-2 transition active:scale-95 disabled:opacity-60"
                  >
                    <Download className="w-4 h-4" />
                    <span>{isGeneratingPdf ? 'Gerando PDF...' : `Baixar PDF (${activeFormat})`}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="py-3 px-4 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-2xl text-xs sm:text-sm font-black shadow-sm flex items-center justify-center gap-2 transition active:scale-95"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Imprimir ({activeFormat})</span>
                  </button>
                </div>
              </div>

              {/* Aviso Mobile de Scroll Horizontal para Visualização Fiel */}
              <div className="sm:hidden bg-amber-50 border border-amber-200 text-amber-900 px-3 py-2 rounded-xl text-[11px] flex items-center gap-2 no-print">
                <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Deslize para o lado abaixo para conferir a folha completa ou toque em <strong>Baixar PDF</strong> / <strong>WhatsApp</strong>.</span>
              </div>

              {/* Área da Nota Renderizada (Com scroll horizontal suave no celular e 100% fiel na impressão) */}
              <div className="bg-slate-200/70 p-2 sm:p-6 rounded-3xl overflow-x-auto print:bg-white print:p-0 print:overflow-visible">
                <ServiceNoteDocument
                  ref={printRef}
                  note={selectedNote}
                  format={activeFormat}
                  isEditable={true}
                  onLogoUpload={handleLogoUpdateInline}
                />
              </div>
            </>
          ) : (
            <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center space-y-3 no-print">
              <FileText className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">Nenhuma Nota Selecionada</h3>
              <p className="text-xs text-slate-500">
                Selecione uma nota ao lado ou clique no botão acima para criar sua primeira Nota de Serviço.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modal de Criação / Edição */}
      <ServiceNoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        noteToEdit={noteToEdit}
        onSave={handleSaveNote}
      />
    </div>
  );
};
