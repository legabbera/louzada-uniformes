import React, { useState, useMemo } from 'react';
import { 
  Search, Filter, SlidersHorizontal, ArrowUpDown, 
  Check, MessageCircle, Eye, ShoppingBag, X, Sparkles, Layers,
  UtensilsCrossed, HeartPulse, Building2, HardHat
} from 'lucide-react';
import { store } from '../../services/store';
import { Product, SectorId, GenderType } from '../../types';
import { formatCurrency, buildWhatsAppLink } from '../../utils/formatters';

interface CatalogPageProps {
  initialSector?: SectorId | null;
  onOpenProductDetail: (product: Product) => void;
  onOpenQuoteModal: (product?: Product) => void;
  onNavigate: (path: string) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  initialSector = null,
  onOpenProductDetail,
  onOpenQuoteModal,
  onNavigate,
}) => {
  const [selectedSector, setSelectedSector] = useState<SectorId | 'todos'>(initialSector || 'todos');
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');
  const [selectedGender, setSelectedGender] = useState<GenderType | 'todos'>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [quoteCart, setQuoteCart] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const sectors = store.getSectors();
  const categories = store.getCategories();
  const allProducts = store.getProducts().filter(p => p.isActive);
  const company = store.getCompanySettings();

  // Filter categories by sector
  const availableCategories = useMemo(() => {
    if (selectedSector === 'todos') return categories;
    return categories.filter(c => c.sectorId === selectedSector);
  }, [categories, selectedSector]);

  // Filter products
  const filteredProducts = useMemo(() => {
    return allProducts.filter(p => {
      // Sector filter
      if (selectedSector !== 'todos' && p.sectorId !== selectedSector) return false;
      
      // Category filter
      if (selectedCategory !== 'todas' && p.categoryId !== selectedCategory) return false;

      // Gender filter
      if (selectedGender !== 'todos' && p.gender !== selectedGender) return false;

      // Featured filter
      if (onlyFeatured && !p.isFeatured) return false;

      // Search query filter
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
  }, [allProducts, selectedSector, selectedCategory, selectedGender, onlyFeatured, searchQuery]);

  // Toggle quote cart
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

  // Send entire quote cart via WhatsApp
  const handleSendCartWhatsApp = () => {
    if (quoteCart.length === 0) return;
    const itemsList = quoteCart
      .map((p, idx) => `${idx + 1}. *${p.name}* (Ref: ${p.sku}) — Modelagem: ${p.gender}`)
      .join('\n');

    const msg = `Olá equipe Louzada Uniformes!\n\n` +
      `Gostaria de solicitar um orçamento para os seguintes uniformes que selecionei no catálogo digital:\n\n` +
      `${itemsList}\n\n` +
      `Poderiam me passar a tabela de preços para faturamento PJ e prazos de entrega?`;

    window.open(buildWhatsAppLink(company.whatsapp, msg), '_blank');
  };

  const getSectorIcon = (id: SectorId) => {
    switch (id) {
      case 'gastronomia': return UtensilsCrossed;
      case 'saude': return HeartPulse;
      case 'corporativo': return Building2;
      case 'operacional': return HardHat;
      default: return Layers;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Page Header */}
      <div className="bg-[#0B192C] text-white rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-card">
        <div className="max-w-3xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Catálogo Comercial Completo
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            Uniformes & Vestuário Profissional
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
            Navegue por setor, categoria ou busque por tecidos e aplicações. Monte sua lista de cotação ou solicite proposta com personalização de bordado.
          </p>
        </div>
      </div>

      {/* Sector Quick Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => {
            setSelectedSector('todos');
            setSelectedCategory('todas');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold shrink-0 transition ${
            selectedSector === 'todos'
              ? 'bg-[#0B192C] text-amber-400 shadow-md'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Todos os Setores ({allProducts.length})</span>
        </button>

        {sectors.map((s) => {
          const Icon = getSectorIcon(s.id);
          const count = allProducts.filter(p => p.sectorId === s.id).length;
          const isSelected = selectedSector === s.id;

          return (
            <button
              key={s.id}
              onClick={() => {
                setSelectedSector(s.id);
                setSelectedCategory('todas');
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold shrink-0 transition ${
                isSelected
                  ? 'bg-[#0B192C] text-amber-400 shadow-md'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4 text-amber-500" />
              <span>{s.name} ({count})</span>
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
              placeholder="Buscar por nome, SKU, tecido..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs pl-9 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500"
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
              className="w-full text-xs py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500 font-medium"
            >
              <option value="todas">Todas as Categorias</option>
              {availableCategories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Gender Filter */}
          <div>
            <select
              value={selectedGender}
              onChange={(e) => setSelectedGender(e.target.value as any)}
              className="w-full text-xs py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500 font-medium"
            >
              <option value="todos">Público: Todos (Masc / Fem / Unisex)</option>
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
                className="w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500"
              />
              <span>Apenas produtos em destaque</span>
            </label>
          </div>
        </div>
      </div>

      {/* Floating Quote Cart Bar (if items picked) */}
      {quoteCart.length > 0 && (
        <div className="sticky top-24 z-30 bg-[#0B192C] text-white p-4 rounded-2xl shadow-xl flex items-center justify-between gap-4 animate-in slide-in-from-top-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-sm">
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
              className="flex items-center gap-1.5 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow transition"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Orçar Lista no WhatsApp</span>
            </button>
          </div>
        </div>
      )}

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>Exibindo <strong>{filteredProducts.length}</strong> modelos encontrados</span>
        {(selectedSector !== 'todos' || selectedCategory !== 'todas' || selectedGender !== 'todos' || searchQuery) && (
          <button
            onClick={() => {
              setSelectedSector('todos');
              setSelectedCategory('todas');
              setSelectedGender('todos');
              setSearchQuery('');
            }}
            className="text-amber-600 hover:underline font-bold"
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
                  {/* Photo with badges */}
                  <div 
                    onClick={() => onOpenProductDetail(prod)}
                    className="relative aspect-4/3 overflow-hidden bg-slate-100 cursor-pointer"
                  >
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#0B192C]/85 backdrop-blur-xs text-amber-400 font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                      {prod.sku}
                    </div>

                    <div className="absolute top-3 right-3 flex flex-col gap-1 items-end">
                      {prod.isFeatured && (
                        <span className="bg-amber-500 text-slate-950 font-extrabold text-[9px] uppercase px-2 py-0.5 rounded shadow">
                          Destaque
                        </span>
                      )}
                      <span className="bg-white/90 backdrop-blur-xs text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded capitalize shadow-xs">
                        {prod.gender}
                      </span>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-5 space-y-2.5">
                    <div className="text-[11px] font-bold text-amber-600 uppercase tracking-wide">
                      {prod.categoryName}
                    </div>
                    <h3 
                      onClick={() => onOpenProductDetail(prod)}
                      className="font-bold text-slate-900 text-base leading-tight hover:text-amber-600 transition cursor-pointer"
                    >
                      {prod.name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {prod.shortDescription}
                    </p>

                    {/* Fabric and Application */}
                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-[11px] text-slate-600 space-y-1">
                      <div>
                        <strong className="text-slate-800">Tecido:</strong> {prod.fabricType}
                      </div>
                      <div className="line-clamp-1">
                        <strong className="text-slate-800">Ideal p/:</strong> {prod.professionalApplication}
                      </div>
                    </div>

                    {/* Sizes and Colors */}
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

                {/* Footer and Cart */}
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
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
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
                      className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs transition shadow-2xs"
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
