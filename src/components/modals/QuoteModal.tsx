import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Send, CheckCircle, Sparkles, Building2, User, Phone, MapPin } from 'lucide-react';
import { Product } from '../../types';
import { store } from '../../services/store';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProduct?: Product | null;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, selectedProduct }) => {
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    whatsapp: '',
    city: '',
    state: 'SP',
    quantity: '20',
    customization: 'Bordado com Logo da Empresa',
    notes: '',
    productId: selectedProduct?.id || '',
  });

  const [submitted, setSubmitted] = useState(false);
  const products = store.getProducts().filter(p => p.isActive);
  const company = store.getCompanySettings();

  useEffect(() => {
    if (selectedProduct) {
      setFormData(prev => ({ ...prev, productId: selectedProduct.id }));
    }
  }, [selectedProduct]);

  if (!isOpen) return null;

  const currentProd = products.find(p => p.id === formData.productId) || selectedProduct;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Create or save customer in store
    const customer = store.saveCustomer({
      name: formData.name,
      companyName: formData.companyName || formData.name,
      personType: formData.companyName ? 'pj' : 'pf',
      whatsapp: formData.whatsapp,
      phone: formData.whatsapp,
      address: {
        street: '',
        number: '',
        neighborhood: '',
        city: formData.city,
        state: formData.state,
        zipCode: '',
      },
      sector: (currentProd?.sectorId as any) || 'corporativo',
      employeesCount: parseInt(formData.quantity) || 10,
      leadSource: 'site',
      notes: `Interesse no produto ${currentProd?.name || 'Geral'}. Personalização: ${formData.customization}. Observações: ${formData.notes}`,
    });

    // 2. Create Opportunity in CRM
    const estValue = currentProd ? currentProd.referencePrice * parseInt(formData.quantity || '1') : 1500;
    store.saveOpportunity({
      customerId: customer.id,
      customerName: customer.name,
      customerCompany: customer.companyName,
      customerWhatsapp: customer.whatsapp,
      stage: 'novo_contato',
      items: currentProd ? [
        {
          productId: currentProd.id,
          productName: currentProd.name,
          quantity: parseInt(formData.quantity) || 10,
          unitPrice: currentProd.referencePrice,
          subtotal: estValue,
        }
      ] : [],
      estimatedValue: estValue,
      negotiatedValue: estValue,
      notes: `Solicitação via site. Detalhes: ${formData.customization} - ${formData.notes}`,
    });

    setSubmitted(true);
  };

  const handleOpenWhatsApp = () => {
    const prodName = currentProd ? currentProd.name : 'Uniformes Diversos';
    const prodSku = currentProd ? ` (Ref: ${currentProd.sku})` : '';
    const message = `Olá equipe Louzada Uniformes!\n\n` +
      `*Solicitação de Proposta Comercial*\n` +
      `👤 *Responsável:* ${formData.name}\n` +
      `🏢 *Empresa:* ${formData.companyName || 'Não informado'}\n` +
      `📍 *Cidade:* ${formData.city} - ${formData.state}\n` +
      `📦 *Produto de Interesse:* ${prodName}${prodSku}\n` +
      `🔢 *Quantidade Prevista:* ${formData.quantity} peças\n` +
      `✨ *Personalização:* ${formData.customization}\n` +
      (formData.notes ? `📝 *Observações:* ${formData.notes}\n\n` : '\n') +
      `Aguardo retorno com a proposta e amostras!`;

    const cleanPhone = company.whatsapp.replace(/\D/g, '');
    const url = `https://wa.me/55${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    onClose();
    setSubmitted(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-100">
        {/* Header */}
        <div className="bg-[#0B192C] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            Atendimento B2B Especializado
          </div>
          <h3 className="text-xl font-black tracking-tight">Solicitar Orçamento Personalizado</h3>
          <p className="text-xs text-slate-300 mt-1">
            Receba uma proposta detalhada com tabela de medidas e opções de personalização.
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4 animate-in fade-in">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle className="w-10 h-10" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">Solicitação Registrada com Sucesso!</h4>
                <p className="text-xs text-slate-600 mt-1 max-w-sm mx-auto">
                  Sua oportunidade foi salva em nosso sistema. Deseja agilizar o atendimento falando agora mesmo com nosso consultor no WhatsApp?
                </p>
              </div>

              <div className="pt-4 flex flex-col gap-2">
                <button
                  onClick={handleOpenWhatsApp}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-md transition"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span>Enviar Agora no WhatsApp</span>
                </button>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-700 py-2"
                >
                  Fechar janela
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Product selection preview */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Peça / Modelo de Interesse
                </label>
                <select
                  value={formData.productId}
                  onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                  className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                >
                  <option value="">Selecione um produto do catálogo (opcional)</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — Ref: {p.sku} ({p.categoryName})
                    </option>
                  ))}
                </select>
              </div>

              {/* Company & Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Nome da Empresa *
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="Ex: Restaurante Bela Vista"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Seu Nome *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="Ex: Carlos Silva"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>
              </div>

              {/* WhatsApp & Quantity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    WhatsApp para Contato *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      placeholder="(11) 98765-4321"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Qtd. Estimada de Peças
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder="Ex: 25"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full text-xs px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500 font-semibold"
                  />
                </div>
              </div>

              {/* City & State */}
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Cidade *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="Ex: São Paulo"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    UF
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full text-xs px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500 font-semibold"
                  >
                    {['SP', 'RJ', 'MG', 'PR', 'SC', 'RS', 'BA', 'GO', 'DF', 'ES', 'Outro'].map(uf => (
                      <option key={uf} value={uf}>{uf}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Customization Options */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Tipo de Personalização Desejada
                </label>
                <select
                  value={formData.customization}
                  onChange={(e) => setFormData({ ...formData, customization: e.target.value })}
                  className="w-full text-xs px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                >
                  <option value="Bordado com Logo da Empresa">Bordado Computadorizado de Alta Definição</option>
                  <option value="Silk Screen / Estampa">Silk Screen / Estampa Têxtil</option>
                  <option value="Transfer DTF">Transfer Digital DTF em Cores Vivas</option>
                  <option value="Sem Personalização (Peças Lisas)">Peças Lisas (Sem bordado/estampa)</option>
                  <option value="Ainda não decidi (preciso de orientação)">Preciso de orientação do consultor</option>
                </select>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Detalhes Adicionais (opcional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Ex: Cores corporativas da nossa marca são azul e cinza; precisamos de entrega até dia 20."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500 resize-none"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-900 font-bold text-xs shadow-md transition"
                >
                  <Send className="w-4 h-4" />
                  <span>SOLICITAR PROPOSTA</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenWhatsApp}
                  className="flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs transition"
                  title="Enviar direto pelo WhatsApp"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span className="hidden sm:inline">WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
