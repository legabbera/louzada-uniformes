import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, Check, Sparkles, User, ShoppingBag, Building, DollarSign } from 'lucide-react';
import { ServiceNote, ServiceNoteItem, Customer, Product } from '../../types';
import { store } from '../../services/store';
import { formatCurrency } from '../../utils/formatters';

interface ServiceNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  noteToEdit?: ServiceNote | null;
  onSave: (note: ServiceNote) => void;
}

export const ServiceNoteModal: React.FC<ServiceNoteModalProps> = ({
  isOpen,
  onClose,
  noteToEdit,
  onSave,
}) => {
  const customers = store.getCustomers();
  const products = store.getProducts();

  const [activeTab, setActiveTab] = useState<'dados' | 'itens' | 'empresa'>('dados');

  // Form State
  const [noteNumber, setNoteNumber] = useState('');
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);
  const [status, setStatus] = useState<ServiceNote['status']>('orcamento');
  const [format, setFormat] = useState<'A4' | 'A5'>('A4');

  // Client
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientCnpjCpf, setClientCnpjCpf] = useState('');
  const [clientIe, setClientIe] = useState('');
  const [clientAddress, setClientAddress] = useState('');
  const [clientNeighborhood, setClientNeighborhood] = useState('');
  const [clientCity, setClientCity] = useState('Itaboraí');
  const [clientState, setClientState] = useState('RJ');
  const [clientZipCode, setClientZipCode] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientWhatsapp, setClientWhatsapp] = useState('');
  const [paymentTerms, setPaymentTerms] = useState('50% entrada e 50% na entrega');

  // Signatures & Notes
  const [sellerName, setSellerName] = useState('FC Louzada');
  const [buyerName, setBuyerName] = useState('Vemont');
  const [buyerRole, setBuyerRole] = useState('COMPRAS');
  const [specialNotes, setSpecialNotes] = useState('bordado bolso\nmais bordado 7,00 cada');

  // Items
  const [items, setItems] = useState<ServiceNoteItem[]>([]);

  // Company Info
  const [companyLogoUrl, setCompanyLogoUrl] = useState('/logo-louzada.png');
  const [companyActivity, setCompanyActivity] = useState('Confecção de Uniformes, Roupas e Acessórios');
  const [companyPhones, setCompanyPhones] = useState('21 976295917');
  const [companyWebsite, setCompanyWebsite] = useState('www.louzadauniformes.com.br');
  const [companyEmails, setCompanyEmails] = useState('contato@louzadauniformes.com.br - jane.louzadauniforme@gmail.com');
  const [companyCnpj, setCompanyCnpj] = useState('24.331.833/0001-01');
  const [companyAddress, setCompanyAddress] = useState('Rua 14, Lote 758, Quadra 26 - Aldeia da Prata');
  const [companyCityStateZip, setCompanyCityStateZip] = useState('Itaboraí - RJ - CEP 24.858-036');
  const [companyBadgeTitle, setCompanyBadgeTitle] = useState('ORÇ');

  // Load noteToEdit or defaults
  useEffect(() => {
    if (noteToEdit) {
      setNoteNumber(noteToEdit.noteNumber);
      setIssueDate(noteToEdit.issueDate);
      setStatus(noteToEdit.status);
      setFormat(noteToEdit.format);
      setSelectedCustomerId(noteToEdit.customerId || '');
      setClientName(noteToEdit.clientName);
      setClientCnpjCpf(noteToEdit.clientCnpjCpf || '');
      setClientIe(noteToEdit.clientIe || '');
      setClientAddress(noteToEdit.clientAddress || '');
      setClientNeighborhood(noteToEdit.clientNeighborhood || '');
      setClientCity(noteToEdit.clientCity || 'Itaboraí');
      setClientState(noteToEdit.clientState || 'RJ');
      setClientZipCode(noteToEdit.clientZipCode || '');
      setClientPhone(noteToEdit.clientPhone || '');
      setClientWhatsapp(noteToEdit.clientWhatsapp || '');
      setPaymentTerms(noteToEdit.paymentMethodAndTerms);
      setSellerName(noteToEdit.sellerName);
      setBuyerName(noteToEdit.buyerName);
      setBuyerRole(noteToEdit.buyerRole || 'COMPRAS');
      setSpecialNotes(noteToEdit.specialNotes || '');
      setItems(noteToEdit.items || []);

      if (noteToEdit.companyInfo) {
        setCompanyLogoUrl(noteToEdit.companyInfo.logoUrl || '/logo-louzada.png');
        setCompanyActivity(noteToEdit.companyInfo.activityDescription || '');
        setCompanyPhones(noteToEdit.companyInfo.phones || '');
        setCompanyWebsite(noteToEdit.companyInfo.website || '');
        setCompanyEmails(noteToEdit.companyInfo.emails || '');
        setCompanyCnpj(noteToEdit.companyInfo.cnpj || '');
        setCompanyAddress(noteToEdit.companyInfo.address || '');
        setCompanyCityStateZip(noteToEdit.companyInfo.cityStateZip || '');
        setCompanyBadgeTitle(noteToEdit.companyInfo.badgeTitle || 'ORÇ');
      }
    } else {
      setNoteNumber(store.getNextServiceNoteNumber());
      setIssueDate(new Date().toISOString().split('T')[0]);
      setStatus('orcamento');
      setFormat('A4');
      setSelectedCustomerId('');
      setClientName('');
      setClientCnpjCpf('');
      setClientIe('');
      setClientAddress('');
      setClientNeighborhood('');
      setClientCity('Itaboraí');
      setClientState('RJ');
      setClientZipCode('');
      setClientPhone('');
      setClientWhatsapp('');
      setPaymentTerms('50% entrada e 50% na entrega');
      setSellerName('FC Louzada');
      setBuyerName('');
      setBuyerRole('COMPRAS');
      setSpecialNotes('bordado bolso\nmais bordado 7,00 cada');
      setItems([
        {
          id: 'item-1',
          itemNumber: 1,
          description: 'Camisa polo (preta)',
          quantity: 1,
          unitPrice: 49.90,
          total: 49.90,
        },
      ]);
    }
  }, [noteToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSelectCustomer = (custId: string) => {
    setSelectedCustomerId(custId);
    const c = customers.find(x => x.id === custId);
    if (c) {
      setClientName(c.companyName || c.name);
      setClientCnpjCpf(c.document);
      setClientPhone(c.phone);
      setClientWhatsapp(c.whatsapp);
      setClientAddress(`${c.address.street}, ${c.address.number}`);
      setClientNeighborhood(c.address.neighborhood);
      setClientCity(c.address.city);
      setClientState(c.address.state);
      setClientZipCode(c.address.zipCode);
      setBuyerName(c.name);
    }
  };

  const handleAddItem = (presetProduct?: Product) => {
    const newItem: ServiceNoteItem = {
      id: 'item-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      itemNumber: items.length + 1,
      description: presetProduct ? presetProduct.name : 'Novo Item / Uniforme',
      categoryOrGender: presetProduct ? (presetProduct.gender === 'masculino' ? 'Masculina' : presetProduct.gender === 'feminino' ? 'Feminina' : 'Unissex') : '',
      size: 'm',
      quantity: 1,
      unitPrice: presetProduct ? presetProduct.referencePrice : 50.00,
      total: presetProduct ? presetProduct.referencePrice : 50.00,
    };
    setItems([...items, newItem]);
  };

  const handleUpdateItem = (index: number, field: keyof ServiceNoteItem, value: any) => {
    const next = [...items];
    const it = { ...next[index], [field]: value };
    if (field === 'quantity' || field === 'unitPrice') {
      const q = field === 'quantity' ? Number(value) : it.quantity;
      const u = field === 'unitPrice' ? Number(value) : it.unitPrice;
      it.total = (q || 0) * (u || 0);
    }
    next[index] = it;
    setItems(next);
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, idx) => idx !== index));
  };

  const totalCalculado = items.reduce((acc, it) => acc + (it.total || 0), 0);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setCompanyLogoUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) {
      alert('Por favor, informe o nome do cliente.');
      return;
    }

    const noteData: ServiceNote = {
      id: noteToEdit?.id || 'note-' + Date.now(),
      noteNumber: noteNumber || 'ORÇ-001',
      issueDate: issueDate,
      status: status,
      customerId: selectedCustomerId || undefined,
      clientName: clientName,
      clientCnpjCpf: clientCnpjCpf,
      clientIe: clientIe,
      clientAddress: clientAddress,
      clientNeighborhood: clientNeighborhood,
      clientCity: clientCity,
      clientState: clientState,
      clientZipCode: clientZipCode,
      clientPhone: clientPhone,
      clientWhatsapp: clientWhatsapp,
      paymentMethodAndTerms: paymentTerms,
      sellerName: sellerName,
      buyerName: buyerName,
      buyerRole: buyerRole,
      specialNotes: specialNotes,
      format: format,
      items: items,
      subtotal: totalCalculado,
      discount: 0,
      total: totalCalculado,
      createdAt: noteToEdit?.createdAt || new Date().toISOString(),
      companyInfo: {
        logoUrl: companyLogoUrl,
        activityDescription: companyActivity,
        phones: companyPhones,
        website: companyWebsite,
        emails: companyEmails,
        cnpj: companyCnpj,
        address: companyAddress,
        cityStateZip: companyCityStateZip,
        badgeTitle: companyBadgeTitle,
      },
    };

    onSave(noteData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header Modal */}
        <div className="p-4 sm:p-5 bg-[#0B192C] text-white flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-lg sm:text-xl font-black flex items-center gap-2 text-amber-400">
              <ShoppingBag className="w-5 h-5" />
              <span>{noteToEdit ? 'Editar Nota de Serviço' : 'Nova Nota de Serviço & Orçamento'}</span>
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Formatação pronta para celular, WhatsApp e impressão em PDF A4/A5
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation (Touch-Friendly) */}
        <div className="flex border-b border-slate-200 bg-slate-50 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('dados')}
            className={`flex-1 py-3 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 border-b-2 transition ${
              activeTab === 'dados'
                ? 'border-amber-500 text-amber-800 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <User className="w-4 h-4" />
            <span>1. Cliente & Dados</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('itens')}
            className={`flex-1 py-3 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 border-b-2 transition ${
              activeTab === 'itens'
                ? 'border-amber-500 text-amber-800 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>2. Itens ({items.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('empresa')}
            className={`flex-1 py-3 text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 border-b-2 transition ${
              activeTab === 'empresa'
                ? 'border-amber-500 text-amber-800 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building className="w-4 h-4" />
            <span>3. Logo & Empresa</span>
          </button>
        </div>

        {/* Form Body (Scrollable) */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* TAB 1: DADOS BÁSICOS & CLIENTE */}
          {activeTab === 'dados' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Número da Nota / ORÇ *
                  </label>
                  <input
                    type="text"
                    required
                    value={noteNumber}
                    onChange={(e) => setNoteNumber(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-sm focus:ring-2 focus:ring-amber-500"
                    placeholder="Ex: ORÇ-001"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Data da Nota *
                  </label>
                  <input
                    type="date"
                    required
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Formato de Impressão Padrão
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFormat('A4')}
                      className={`py-2 text-xs font-bold rounded-xl border ${
                        format === 'A4' ? 'bg-[#0B192C] text-amber-400 border-[#0B192C]' : 'bg-white text-slate-700 border-slate-300'
                      }`}
                    >
                      A4 (Grande)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormat('A5')}
                      className={`py-2 text-xs font-bold rounded-xl border ${
                        format === 'A5' ? 'bg-[#0B192C] text-amber-400 border-[#0B192C]' : 'bg-white text-slate-700 border-slate-300'
                      }`}
                    >
                      A5 (Compacto)
                    </button>
                  </div>
                </div>
              </div>

              {/* Importar Cliente ou Preencher */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                    Dados do Cliente
                  </span>
                  {customers.length > 0 && (
                    <select
                      value={selectedCustomerId}
                      onChange={(e) => handleSelectCustomer(e.target.value)}
                      className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-medium"
                    >
                      <option value="">Selecionar cliente cadastrado...</option>
                      {customers.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.companyName || c.name}
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Nome / Razão Social do Cliente *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold focus:ring-2 focus:ring-amber-500"
                      placeholder="Ex: Gardem proposta"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      CNPJ / CPF
                    </label>
                    <input
                      type="text"
                      value={clientCnpjCpf}
                      onChange={(e) => setClientCnpjCpf(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-sm"
                      placeholder="Ex: 00.000.000/0001-00"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Inscrição Estadual (INSC)
                    </label>
                    <input
                      type="text"
                      value={clientIe}
                      onChange={(e) => setClientIe(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      placeholder="Isento ou Nº"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Telefone / WhatsApp
                    </label>
                    <input
                      type="text"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      placeholder="Ex: 21 976295917"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Forma de Pagamento (FORMA PGT)
                    </label>
                    <input
                      type="text"
                      value={paymentTerms}
                      onChange={(e) => setPaymentTerms(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
                      placeholder="Ex: 50% entrada e 50% na entrega"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Endereço</label>
                    <input
                      type="text"
                      value={clientAddress}
                      onChange={(e) => setClientAddress(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                      placeholder="Rua, número"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Bairro</label>
                    <input
                      type="text"
                      value={clientNeighborhood}
                      onChange={(e) => setClientNeighborhood(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Cidade / UF</label>
                    <input
                      type="text"
                      value={clientCity}
                      onChange={(e) => setClientCity(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Responsáveis e Assinaturas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nome do Vendedor / Consultor
                  </label>
                  <input
                    type="text"
                    value={sellerName}
                    onChange={(e) => setSellerName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold"
                    placeholder="Ex: FC Louzada"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nome do Comprador / Responsável Cliente
                  </label>
                  <input
                    type="text"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold"
                    placeholder="Ex: Vemont"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ITENS DA NOTA */}
          {activeTab === 'itens' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Tabela de Produtos & Serviços</h3>
                  <p className="text-xs text-slate-500">Adicione as peças, tamanhos, quantidades e valores unitários</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAddItem()}
                    className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold px-3 py-2 rounded-xl text-xs shadow-sm transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Adicionar Linha</span>
                  </button>
                </div>
              </div>

              {/* Quick Preset Selector from Catalog */}
              {products.length > 0 && (
                <div className="bg-amber-50/60 p-3 rounded-2xl border border-amber-200/80 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-amber-900 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Inserir Rápido do Catálogo:</span>
                  </span>
                  {products.slice(0, 5).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleAddItem(p)}
                      className="bg-white hover:bg-amber-100 text-amber-950 border border-amber-300 text-[11px] font-semibold px-2.5 py-1 rounded-lg transition"
                    >
                      + {p.name} ({formatCurrency(p.referencePrice)})
                    </button>
                  ))}
                </div>
              )}

              {/* Items List (Responsive for Mobile) */}
              <div className="space-y-3">
                {items.map((it, idx) => (
                  <div
                    key={it.id || idx}
                    className="bg-slate-50 p-3 sm:p-4 rounded-2xl border border-slate-200 space-y-2 relative"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                        Item #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(idx)}
                        className="text-rose-500 hover:text-rose-700 p-1 rounded-lg hover:bg-rose-50 transition"
                        title="Remover linha"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <div className="sm:col-span-6">
                        <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Descrição do Produto</label>
                        <input
                          type="text"
                          required
                          value={it.description}
                          onChange={(e) => handleUpdateItem(idx, 'description', e.target.value)}
                          className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-semibold"
                          placeholder="Ex: Camisa social manga curta (preta)"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Gênero/Setor</label>
                        <input
                          type="text"
                          value={it.categoryOrGender || ''}
                          onChange={(e) => handleUpdateItem(idx, 'categoryOrGender', e.target.value)}
                          className="w-full px-2 py-1.5 rounded-xl border border-slate-300 text-xs"
                          placeholder="Ex: Masculina"
                        />
                      </div>
                      <div className="sm:col-span-1">
                        <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Tam.</label>
                        <input
                          type="text"
                          value={it.size || ''}
                          onChange={(e) => handleUpdateItem(idx, 'size', e.target.value)}
                          className="w-full px-2 py-1.5 rounded-xl border border-slate-300 text-xs uppercase text-center font-bold"
                          placeholder="G"
                        />
                      </div>
                      <div className="sm:col-span-1">
                        <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Qtd</label>
                        <input
                          type="number"
                          min="1"
                          value={it.quantity}
                          onChange={(e) => handleUpdateItem(idx, 'quantity', e.target.value)}
                          className="w-full px-2 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-center font-mono"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-slate-600 mb-0.5">Unit. (R$)</label>
                        <input
                          type="number"
                          step="0.01"
                          value={it.unitPrice}
                          onChange={(e) => handleUpdateItem(idx, 'unitPrice', e.target.value)}
                          className="w-full px-2 py-1.5 rounded-xl border border-slate-300 text-xs font-mono font-bold text-right"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200">
                      <span className="text-[11px] text-slate-400">Total do item:</span>
                      <strong className="text-slate-900 font-mono font-bold text-sm">
                        {formatCurrency(it.total)}
                      </strong>
                    </div>
                  </div>
                ))}
              </div>

              {/* Special Notes (ex: bordado bolso, cortesias) */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  Observações Especiais na Tabela (Ex: Bordados, Acabamentos, Cortesia)
                </label>
                <textarea
                  rows={2}
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-rose-900 font-semibold focus:ring-2 focus:ring-amber-500"
                  placeholder="Ex: bordado bolso&#10;mais bordado 7,00 cada"
                />
              </div>

              {/* Total Summary */}
              <div className="bg-[#0B192C] text-white p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block uppercase font-bold tracking-wider">
                    Total Geral da Nota
                  </span>
                  <span className="text-xs text-slate-300">
                    {items.length} itens listados
                  </span>
                </div>
                <div className="text-2xl font-black text-amber-400 font-mono">
                  {formatCurrency(totalCalculado)}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: DADOS DA EMPRESA & LOGO QUADRADA */}
          {activeTab === 'empresa' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed">
                <strong>Espaço Personalizável da Empresa:</strong> Você pode ajustar aqui os dados cadastrais e subir sua <strong>Logo Quadrada</strong>. Eles ficarão gravados na nota para envio e impressão!
              </div>

              {/* Logo Upload Box (Quadrada) */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center gap-4">
                <div className="w-28 h-28 bg-white border-2 border-dashed border-slate-300 rounded-2xl flex items-center justify-center overflow-hidden shrink-0 aspect-square">
                  {companyLogoUrl ? (
                    <img src={companyLogoUrl} alt="Logo" className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-[11px] font-bold text-slate-400 text-center px-2">
                      Sem Logo (Formato 1:1)
                    </span>
                  )}
                </div>
                <div className="space-y-2 text-center sm:text-left flex-1">
                  <h4 className="text-xs font-bold text-slate-800 uppercase">Logo da Empresa (Formato Quadrado)</h4>
                  <p className="text-[11px] text-slate-500">
                    Formatos recomendados: PNG ou JPG com fundo transparente ou branco.
                  </p>
                  <label className="inline-block bg-[#0B192C] hover:bg-slate-800 text-amber-400 font-bold px-3 py-1.5 rounded-xl text-xs cursor-pointer shadow-sm">
                    Selecionar Imagem da Logo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                  </label>
                  {companyLogoUrl && (
                    <button
                      type="button"
                      onClick={() => setCompanyLogoUrl('')}
                      className="block text-[11px] text-rose-600 hover:underline mt-1"
                    >
                      Remover Logo
                    </button>
                  )}
                </div>
              </div>

              {/* Company Form Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Título / Atividade da Empresa
                  </label>
                  <input
                    type="text"
                    value={companyActivity}
                    onChange={(e) => setCompanyActivity(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-rose-950"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Telefones / WhatsApp da Empresa
                  </label>
                  <input
                    type="text"
                    value={companyPhones}
                    onChange={(e) => setCompanyPhones(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    CNPJ da Empresa
                  </label>
                  <input
                    type="text"
                    value={companyCnpj}
                    onChange={(e) => setCompanyCnpj(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Site da Empresa
                  </label>
                  <input
                    type="text"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    E-mails de Contato
                  </label>
                  <input
                    type="text"
                    value={companyEmails}
                    onChange={(e) => setCompanyEmails(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Endereço da Empresa
                  </label>
                  <input
                    type="text"
                    value={companyAddress}
                    onChange={(e) => setCompanyAddress(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Cidade, Estado e CEP
                  </label>
                  <input
                    type="text"
                    value={companyCityStateZip}
                    onChange={(e) => setCompanyCityStateZip(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Footer Actions (Sticky Bottom) */}
          <div className="pt-4 border-t border-slate-200 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50 transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-sm shadow-md transition active:scale-95 flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>Salvar Nota de Serviço</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
