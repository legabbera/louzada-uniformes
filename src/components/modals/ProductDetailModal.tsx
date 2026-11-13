import React, { useState } from 'react';
import { X, MessageCircle, Check, Shield, Layers, Scissors, Tag, Info, ArrowRight } from 'lucide-react';
import { Product } from '../../types';
import { formatCurrency, buildWhatsAppLink } from '../../utils/formatters';
import { store } from '../../services/store';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onRequestQuote: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  onRequestQuote,
}) => {
  const [selectedImage, setSelectedImage] = useState<string>('');
  const company = store.getCompanySettings();

  if (!isOpen || !product) return null;

  const currentImage = selectedImage || product.images[0];

  const handleWhatsAppQuote = () => {
    const msg = `Olá! Gostaria de um orçamento para o uniforme *${product.name}* (Ref: *${product.sku}*). Poderiam me enviar valores e tabela de medidas?`;
    const url = buildWhatsAppLink(company.whatsapp, msg);
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-100 max-h-[92vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-slate-700 shadow-md flex items-center justify-center transition"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-4 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Gallery */}
            <div className="space-y-3">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                <img
                  src={currentImage}
                  alt={product.name}
                  className="w-full h-full object-cover transition duration-300"
                />
                <div className="absolute top-3 left-3 bg-[#0B192C]/85 backdrop-blur-xs text-amber-400 font-mono text-[11px] font-bold px-2.5 py-1 rounded-md border border-slate-700">
                  {product.sku}
                </div>
              </div>

              {product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition ${
                        currentImage === img ? 'border-amber-500 scale-105' : 'border-slate-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info details */}
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                    {product.categoryName || 'Vestuário'}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 capitalize">
                    Modelagem: {product.gender}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  {product.name}
                </h2>
                {product.showPricePublic && product.referencePrice > 0 && (
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-black text-[#0B192C]">
                      {formatCurrency(product.referencePrice)}
                    </span>
                    <span className="text-xs text-slate-500">preço de referência sob consulta</span>
                  </div>
                )}
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {product.fullDescription || product.shortDescription}
              </p>

              {/* Technical Badges */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 space-y-2.5 text-xs">
                <div className="flex items-start gap-2 text-slate-700">
                  <Layers className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900">Tecido: </span>
                    <span>{product.fabricType}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-slate-700">
                  <Scissors className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900">Modelagem: </span>
                    <span>{product.modeling}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-slate-700">
                  <Shield className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900">Aplicação Recomendada: </span>
                    <span>{product.professionalApplication}</span>
                  </div>
                </div>
              </div>

              {/* Sizes and Colors */}
              <div className="space-y-3">
                <div>
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                    Tamanhos Disponíveis:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.sizes.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 text-xs font-bold rounded-lg bg-white border border-slate-300 text-slate-800 shadow-2xs"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                    Cores de Linha:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.colors.map((c) => (
                      <span
                        key={c}
                        className="px-2.5 py-1 text-xs font-medium rounded-lg bg-slate-100 text-slate-700 border border-slate-200"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {product.customizationOptions?.length > 0 && (
                  <div>
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                      Personalização da Marca:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.customizationOptions.map((opt) => (
                        <span
                          key={opt}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-amber-50 text-amber-800 border border-amber-200"
                        >
                          <Check className="w-3 h-3 text-amber-600" />
                          {opt}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-500 hidden sm:flex items-center gap-1.5">
            <Info className="w-4 h-4 text-slate-400" />
            Pedido mínimo de {product.minOrderQuantity || 5} peças com personalização.
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={handleWhatsAppQuote}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-md transition"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Orçar no WhatsApp</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onRequestQuote(product);
              }}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B192C] hover:bg-slate-800 text-amber-400 font-bold text-xs shadow-md transition"
            >
              <span>Formulário Completo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
