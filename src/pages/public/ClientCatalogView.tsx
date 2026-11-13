import React, { useEffect } from 'react';
import { 
  Building2, MessageCircle, Printer, Download, Sparkles, CheckCircle2, 
  Layers, ArrowLeft, Phone, Calendar, User, ShieldCheck
} from 'lucide-react';
import { store } from '../../services/store';
import { formatCurrency, formatDate, buildWhatsAppLink } from '../../utils/formatters';

interface ClientCatalogViewProps {
  catalogId: string;
  onNavigate: (path: string) => void;
}

export const ClientCatalogView: React.FC<ClientCatalogViewProps> = ({
  catalogId,
  onNavigate,
}) => {
  const sharedCatalog = store.getSharedCatalogById(catalogId);
  const company = store.getCompanySettings();

  useEffect(() => {
    if (sharedCatalog) {
      store.incrementCatalogView(catalogId);
    }
  }, [catalogId, sharedCatalog]);

  if (!sharedCatalog) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-black text-slate-800">Apresentação Não Encontrada</h2>
        <p className="text-sm text-slate-500">
          O link de catálogo personalizado pode ter expirado ou o identificador é inválido.
        </p>
        <button
          onClick={() => onNavigate('/catalogo')}
          className="px-6 py-2.5 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl"
        >
          Ir para o Catálogo Geral
        </button>
      </div>
    );
  }

  const products = sharedCatalog.productIds
    .map(id => store.getProductById(id))
    .filter(Boolean) as any[];

  const handleWhatsAppAccept = () => {
    const msg = `Olá equipe Louzada! Aqui é ${sharedCatalog.clientName} da empresa *${sharedCatalog.clientCompany}*.\n\n` +
      `Visualizei a proposta e a seleção exclusiva de uniformes enviada (Ref: ${sharedCatalog.title}). Gostaria de dar andamento no pedido!`;
    window.open(buildWhatsAppLink(company.whatsapp, msg), '_blank');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top bar with back and print */}
        <div className="flex items-center justify-between no-print">
          <button
            onClick={() => onNavigate('/')}
            className="flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Site Louzada</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs transition"
            >
              <Printer className="w-4 h-4 text-slate-500" />
              <span>Imprimir / Salvar PDF</span>
            </button>
            <button
              onClick={handleWhatsAppAccept}
              className="flex items-center gap-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-xl shadow transition"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Falar com o Consultor</span>
            </button>
          </div>
        </div>

        {/* Presentation Header Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-card relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-slate-100 pb-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-900 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                Apresentação Comercial Exclusiva
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-[#0B192C] tracking-tight">
                {sharedCatalog.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1">
                <div className="flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-amber-600" />
                  <span>Cliente: <strong className="text-slate-900">{sharedCatalog.clientCompany}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <User className="w-4 h-4 text-amber-600" />
                  <span>Aos cuidados de: <strong className="text-slate-900">{sharedCatalog.clientName}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-amber-600" />
                  <span>Válido até: <strong>{formatDate(sharedCatalog.validUntil)}</strong></span>
                </div>
              </div>
            </div>

            {/* Logo Badge */}
            <div className="text-right shrink-0">
              <div className="bg-[#0B192C] text-white p-4 rounded-2xl inline-block shadow-sm">
                <div className="text-lg font-black tracking-tight text-amber-400 font-serif">LOUZADA</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">Uniformes Profissionais</div>
              </div>
            </div>
          </div>

          {/* Personalized Message from Sales Rep */}
          {sharedCatalog.customMessage && (
            <div className="mt-6 bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
              <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                Mensagem do Consultor:
              </span>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                “{sharedCatalog.customMessage}”
              </p>
              {sharedCatalog.discountPercent && sharedCatalog.discountPercent > 0 ? (
                <div className="mt-3 inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-lg text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Condição Especial: {sharedCatalog.discountPercent}% de desconto para fechamento dentro do prazo de validade.
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Selected Products Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900">
              Modelos Selecionados para Sua Equipe ({products.length})
            </h2>
            <span className="text-xs text-slate-500">
              Bordados e estampas personalizadas sob consulta
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.map((prod) => (
              <div
                key={prod.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  <div className="aspect-16/10 rounded-2xl overflow-hidden bg-slate-100 relative">
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-[#0B192C]/85 text-amber-400 text-[10px] font-mono font-bold px-2.5 py-1 rounded">
                      Ref: {prod.sku}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider block">
                      {prod.categoryName}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">{prod.name}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {prod.shortDescription}
                    </p>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs space-y-1.5">
                    <div>
                      <strong className="text-slate-800">Tecido:</strong> {prod.fabricType}
                    </div>
                    <div>
                      <strong className="text-slate-800">Modelagem:</strong> {prod.modeling} ({prod.gender})
                    </div>
                    <div>
                      <strong className="text-slate-800">Tamanhos:</strong> {prod.sizes.join(', ')}
                    </div>
                    <div>
                      <strong className="text-slate-800">Cores sugeridas:</strong> {prod.colors.join(', ')}
                    </div>
                  </div>
                </div>

                {/* Pricing (if enabled) */}
                {sharedCatalog.showPrices && (
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-semibold">Valor Unitário</span>
                      <div className="flex items-baseline gap-2">
                        {sharedCatalog.discountPercent ? (
                          <>
                            <span className="text-base font-black text-emerald-700">
                              {formatCurrency(prod.referencePrice * (1 - sharedCatalog.discountPercent / 100))}
                            </span>
                            <span className="text-xs text-slate-400 line-through">
                              {formatCurrency(prod.referencePrice)}
                            </span>
                          </>
                        ) : (
                          <span className="text-base font-black text-[#0B192C]">
                            {formatCurrency(prod.referencePrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                      Mín. {prod.minOrderQuantity || 5} peças
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div className="bg-gradient-to-r from-[#0B192C] to-[#1E3E62] text-white p-8 rounded-3xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-bold">Aprovou os modelos para sua equipe?</h3>
            <p className="text-xs text-slate-300">
              Fale agora com nosso consultor para definir a grade de tamanhos e envio do layout digital do bordado.
            </p>
          </div>

          <button
            onClick={handleWhatsAppAccept}
            className="flex items-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-lg transition shrink-0"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            <span>Aprovar via WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
};
