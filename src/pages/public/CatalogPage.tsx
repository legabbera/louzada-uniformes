import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, MessageCircle, ShoppingBag, X, Sparkles, Layers, UtensilsCrossed
} from 'lucide-react';
import { store } from '../../services/store';
import { Product, SectorId, GenderType } from '../../types';
import { formatCurrency, buildWhatsAppLink } from '../../utils/formatters';

interface CatalogPageProps {
  initialSector?: SectorId | null;
  initialCategory?: string | null;
  onOpenProductDetail: (product: Product) => void;
  onOpenQuoteModal: (product?: Product) => void;
  onNavigate: (path: string) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  initialCategory = null,
  onOpenProductDetail,
  onOpenQuoteModal,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'todas');
  const [selectedGender, setSelectedGender] = useState<GenderType | 'todos'>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [quoteCart, setQuoteCart] = useState<Product[]>([]);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  const categories = store.getCategories();
  const allProducts = store.getProducts().filter(p => p.isActive && p.sectorId === 'gastronomia');
  const company = store.getCompanySettings();

  // Filter products
  const filteredProducts = useMemo(() => {
    return allProducts.filter(p => {
      if (selectedCategory !== 'todas' && p.categoryId !== selectedCategory) return false;
      if (selectedGender !== 'todos' && p.gender !== selectedGender) return false;
      if (onlyFeatured && !p.isFeatured) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = p.name.toLowerCase().includes(q);
        const matchSku = p.sku.toLowerCase().includes(q);
        const matchDesc = p.shortDescription.toLowerCase().includes(q);
        const matchFabric = p.fabricType.toLowerCase().includes(q);
        const matchApp = p.professionalApplication.toLowerCase().includes(q);
        if (!matchName && !matchSku && !matchDesc && !matchFabric && !matchApp) return false;
      }

      return true;
    });
  }, [allProducts, selectedCategory, selectedGender, onlyFeatured, searchQuery]);

  const toggleCartItem = (prod: Product) => {
    setQuoteCart(prev => {
      const exists = prev.some(p => p.id === prod.id);
      if (exists) {
        return prev.filter(p => p.id !== prod.id);
      } else {
        return [...prev, prod];
      }
    });
  };

  const isInCart = (prodId: string) => quoteCart.some(p => p.id === prodId);

  const handleSendCartWhatsApp = () => {
    if (quoteCart.length === 0) return;
    const itemsList = quoteCart
      .map((p, idx) => `${idx + 1}. *${p.name}* (Ref: ${p.sku}) — Modelagem: ${p.gender}`)
      .join('\n');

    const msg = `Olá equipe Louzada Uniformes!\n\n` +
      `Gostaria de solicitar um orçamento para os seguintes uniformes de gastronomia selecionados no catálogo digital:\n\n` +
      `${itemsList}\n\n` +
      `Poderiam me passar a tabela de preços para faturamento PJ e prazos de entrega?`;

    window.open(buildWhatsAppLink(company.whatsapp, msg), '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-[#0B192C] via-[#2A0E12] to-[#0B192C] text-white rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-card border border-[#A33239]/30">
        <div className="max-w-3xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A33239] text-white text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            Catálogo Exclusivo • Gastronomia & Hotelaria
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            Uniformes para Cozinha, Salão & Bar
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
            Dólmãs, aventais em lona e couro, camisas de salão, polos e calças profissionais. Monte sua lista de cotação ou solicite proposta com bordado exclusivo.
          </p>
        </div>
      </div>

      {/* Gastronomy Category Quick Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedCategory('todas')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold shrink-0 transition ${
            selectedCategory === 'todas'
              ? 'bg-[#A33239] text-white shadow-md shadow-[#A33239]/25'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-[#FDF2F3] hover:text-[#A33239]'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Todos os Modelos ({allProducts.length})</span>
        </button>

        {categories.map((cat) => {
          const count = allProducts.filter(p => p.categoryId === cat.id).length;
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold shrink-0 transition ${
                isSelected
                  ? 'bg-[#A33239] text-white shadow-md shadow-[#A33239]/25'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-[#FDF2F3] hover:text-[#A33239]'
              }`}
            >
              <UtensilsCrossed className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-[#A33239]'}`} />
              <span>{cat.name} ({count})</span>
            </button>
          );
        })}
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Buscar por dólmã, avental, tecido..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs pl-9 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-[#A33239]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-3 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Dropdown */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full text-xs py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-[#A33239] font-medium"
            >
              <option value="todas">Todas as Categorias</option>
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Gender Filter */}
          <div>
            <select
              value={selectedGender}
              onChange={(e) => setSelectedGender(e.target.value as any)}
              className="w-full text-xs py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-[#A33239] font-medium"
            >
              <option value="todos">Público: Todos (Masc / Fem / Unissex)</option>
              <option value="masculino">Modelagem Masculina</option>
              <option value="feminino">Modelagem Feminina</option>
              <option value="unissex">Modelagem Unissex</option>
            </select>
          </div>

          {/* Toggle Featured */}
          <div className="flex items-center">
            <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={onlyFeatured}
                onChange={(e) => setOnlyFeatured(e.target.checked)}
                className="w-4 h-4 accent-[#A33239] rounded border-slate-300"
              />
              <span>Apenas produtos em destaque</span>
            </label>
          </div>
        </div>
      </div>

      {/* Floating Quote Cart Bar */}
      {quoteCart.length > 0 && (
        <div className="sticky top-24 z-30 bg-[#0B192C] text-white p-4 rounded-2xl shadow-xl flex items-center justify-between gap-4 border border-[#A33239]/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#A33239] text-white flex items-center justify-center font-bold text-sm">
              {quoteCart.length}
            </div>
            <div>
              <div className="font-bold text-xs sm:text-sm">
                {quoteCart.length} {quoteCart.length === 1 ? 'peça selecionada' : 'peças selecionadas'} para cotação
              </div>
              <div className="text-[11px] text-slate-300 hidden sm:block">
                Envie a lista completa para o consultor Louzada no WhatsApp com 1 clique
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setQuoteCart([])}
              className="text-xs text-slate-400 hover:text-white px-2 py-1"
            >
              Limpar
            </button>
            <button
              onClick={handleSendCartWhatsApp}
              className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow transition"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Orçar Lista no WhatsApp</span>
            </button>
          </div>
        </div>
      )}

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>Exibindo <strong>{filteredProducts.length}</strong> modelos de gastronomia encontrados</span>
        {(selectedCategory !== 'todas' || selectedGender !== 'todos' || searchQuery) && (
          <button
            onClick={() => {
              setSelectedCategory('todas');
              setSelectedGender('todos');
              setSearchQuery('');
            }}
            className="text-[#A33239] hover:underline font-bold"
          >
            Limpar todos os filtros
          </button>
        )}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">Nenhum uniforme encontrado</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Não encontramos peças com os filtros selecionados. Tente buscar por outros termos ou redefinir a categoria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((prod) => {
            const inCart = isInCart(prod.id);
            return (
              <div
                key={prod.id}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-card hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div 
                    onClick={() => onOpenProductDetail(prod)}
                    className="relative aspect-4/3 overflow-hidden bg-slate-100 cursor-pointer"
                  >
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#0B192C]/85 backdrop-blur-xs text-[#F8D0D3] font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                      {prod.sku}
                    </div>

                    <div className="absolute top-3 right-3 flex flex-col gap-1 items-end">
                      {prod.isFeatured && (
                        <span className="bg-[#A33239] text-white font-extrabold text-[9px] uppercase px-2 py-0.5 rounded shadow">
                          Destaque
                        </span>
                      )}
                      <span className="bg-white/90 backdrop-blur-xs text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded capitalize shadow-xs">
                        {prod.gender}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="text-[11px] font-bold text-[#A33239] uppercase tracking-wide">
                      {prod.categoryName}
                    </div>
                    <h3 
                      onClick={() => onOpenProductDetail(prod)}
                      className="font-bold text-slate-900 text-base leading-tight hover:text-[#A33239] transition cursor-pointer"
                    >
                      {prod.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {prod.shortDescription}
                    </p>

                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-[11px] text-slate-600 space-y-1">
                      <div>
                        <strong className="text-slate-800">Tecido:</strong> {prod.fabricType}
                      </div>
                      <div className="line-clamp-1">
                        <strong className="text-slate-800">Ideal p/:</strong> {prod.professionalApplication}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                      <div>
                        Tam: <strong className="text-slate-700">{prod.sizes.join(', ')}</strong>
                      </div>
                      <div>
                        {prod.colors.length} cores
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-slate-100 mt-2">
                  <div className="flex items-center justify-between mb-3 pt-3">
                    {prod.showPricePublic && prod.referencePrice > 0 ? (
                      <div>
                        <span className="text-[10px] text-slate-400 block font-semibold">Ref. Unitária</span>
                        <span className="text-base font-black text-[#0B192C]">
                          {formatCurrency(prod.referencePrice)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs font-bold text-slate-700">Preço sob consulta</span>
                    )}

                    <button
                      onClick={() => toggleCartItem(prod)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                        inCart
                          ? 'bg-[#FDF2F3] text-[#A33239] border border-[#F1A8AE]'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{inCart ? 'Na Lista ✓' : '+ Adicionar'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onOpenProductDetail(prod)}
                      className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition"
                    >
                      Ver Detalhes
                    </button>

                    <button
                      onClick={() => onOpenQuoteModal(prod)}
                      className="w-full py-2.5 rounded-xl bg-[#A33239] hover:bg-[#89272D] text-white font-bold text-xs transition shadow-2xs"
                    >
                      Solicitar Orçamento
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
