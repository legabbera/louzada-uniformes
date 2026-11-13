import React, { useState } from 'react';
import { 
  Package, Plus, Search, Edit2, Trash2, Eye, Star, 
  Layers, Check, X, Image as ImageIcon, Tag, ArrowRight
} from 'lucide-react';
import { store } from '../../services/store';
import { Product, SectorId, GenderType } from '../../types';
import { formatCurrency } from '../../utils/formatters';

interface ProductsPageProps {
  onNavigate: (path: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ onNavigate }) => {
  const [products, setProducts] = useState<Product[]>(() => store.getProducts());
  const [searchQuery, setSearchQuery] = useState('');
  const [sectorFilter, setSectorFilter] = useState<string>('todos');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const sectors = store.getSectors();
  const categories = store.getCategories();

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    sectorId: 'gastronomia' as SectorId,
    categoryId: '',
    gender: 'unissex' as GenderType,
    shortDescription: '',
    fullDescription: '',
    professionalApplication: '',
    modeling: 'Corte anatômico confortável',
    fabricType: '',
    colors: 'Branco, Preto, Azul Marinho',
    sizes: 'P, M, G, GG, XG',
    images: '',
    referencePrice: '150.00',
    showPricePublic: true,
    isFeatured: false,
    isActive: true,
    allowQuote: true,
    minOrderQuantity: '5',
    customizationOptions: 'Bordado de Logo, Silk Screen',
  });

  const refreshList = () => {
    setProducts(store.getProducts());
  };

  const handleOpenNew = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      sku: `LOU-${Math.floor(1000 + Math.random() * 9000)}`,
      sectorId: 'gastronomia',
      categoryId: categories[0]?.id || '',
      gender: 'unissex',
      shortDescription: '',
      fullDescription: '',
      professionalApplication: '',
      modeling: 'Corte ergonômico padrão profissional',
      fabricType: 'Sarja Mista 65/35',
      colors: 'Branco, Preto, Azul Marinho',
      sizes: 'P, M, G, GG, XG',
      images: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80',
      referencePrice: '149.90',
      showPricePublic: true,
      isFeatured: false,
      isActive: true,
      allowQuote: true,
      minOrderQuantity: '5',
      customizationOptions: 'Bordado de Logo, Silk Screen, Transfer DTF',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setFormData({
      name: p.name,
      sku: p.sku,
      sectorId: p.sectorId,
      categoryId: p.categoryId,
      gender: p.gender,
      shortDescription: p.shortDescription,
      fullDescription: p.fullDescription,
      professionalApplication: p.professionalApplication,
      modeling: p.modeling,
      fabricType: p.fabricType,
      colors: p.colors.join(', '),
      sizes: p.sizes.join(', '),
      images: p.images.join('\n'),
      referencePrice: p.referencePrice.toString(),
      showPricePublic: p.showPricePublic,
      isFeatured: p.isFeatured,
      isActive: p.isActive,
      allowQuote: p.allowQuote,
      minOrderQuantity: p.minOrderQuantity?.toString() || '5',
      customizationOptions: p.customizationOptions?.join(', ') || '',
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Tem certeza que deseja excluir o modelo "${name}"?`)) {
      store.deleteProduct(id);
      refreshList();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const colorsArr = formData.colors.split(',').map(s => s.trim()).filter(Boolean);
    const sizesArr = formData.sizes.split(',').map(s => s.trim()).filter(Boolean);
    const imagesArr = formData.images.split('\n').map(s => s.trim()).filter(Boolean);
    const customArr = formData.customizationOptions.split(',').map(s => s.trim()).filter(Boolean);

    store.saveProduct({
      id: editingProduct?.id,
      name: formData.name,
      sku: formData.sku,
      sectorId: formData.sectorId,
      categoryId: formData.categoryId || categories[0]?.id || 'cat-dolmas',
      gender: formData.gender,
      shortDescription: formData.shortDescription,
      fullDescription: formData.fullDescription || formData.shortDescription,
      professionalApplication: formData.professionalApplication,
      modeling: formData.modeling,
      fabricType: formData.fabricType,
      colors: colorsArr.length > 0 ? colorsArr : ['Branco', 'Preto'],
      sizes: sizesArr.length > 0 ? sizesArr : ['P', 'M', 'G', 'GG'],
      images: imagesArr.length > 0 ? imagesArr : [
        'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80'
      ],
      referencePrice: parseFloat(formData.referencePrice) || 0,
      showPricePublic: formData.showPricePublic,
      isFeatured: formData.isFeatured,
      isActive: formData.isActive,
      allowQuote: formData.allowQuote,
      minOrderQuantity: parseInt(formData.minOrderQuantity) || 5,
      customizationOptions: customArr,
    });

    setIsModalOpen(false);
    refreshList();
  };

  const filteredProducts = products.filter(p => {
    if (sectorFilter !== 'todos' && p.sectorId !== sectorFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.fabricType.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Gestão de Produtos & Catálogo
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Cadastro de uniformes, especificações de tecidos, modelagens e preços de referência.
          </p>
        </div>

        <button
          onClick={handleOpenNew}
          className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-xs transition"
        >
          <Plus className="w-4 h-4" />
          <span>Cadastrar Novo Uniforme</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          <input
            type="text"
            placeholder="Buscar por nome do modelo, SKU ou tecido..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <select
          value={sectorFilter}
          onChange={(e) => setSectorFilter(e.target.value)}
          className="text-xs py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl font-medium"
        >
          <option value="todos">Todos os 4 Setores</option>
          {sectors.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </div>

      {/* Grid of Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((prod) => (
          <div
            key={prod.id}
            className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-card flex flex-col justify-between hover:shadow-lg transition"
          >
            <div>
              <div className="aspect-4/3 bg-slate-100 relative overflow-hidden">
                <img
                  src={prod.images[0]}
                  alt={prod.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2.5 left-2.5 bg-[#0B192C]/90 text-amber-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                  {prod.sku}
                </div>
                {prod.isFeatured && (
                  <div className="absolute top-2.5 right-2.5 bg-amber-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded shadow">
                    Destaque
                  </div>
                )}
              </div>

              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-amber-600">
                  <span>{prod.categoryName}</span>
                  <span className="text-slate-400">{prod.gender}</span>
                </div>

                <h3 className="font-bold text-slate-900 text-sm leading-snug">
                  {prod.name}
                </h3>

                <p className="text-[11px] text-slate-500 line-clamp-2">
                  {prod.shortDescription}
                </p>

                <div className="bg-slate-50 p-2 rounded-xl text-[10px] text-slate-600 space-y-0.5">
                  <div><strong>Tecido:</strong> {prod.fabricType}</div>
                  <div><strong>Tamanhos:</strong> {prod.sizes.join(', ')}</div>
                </div>
              </div>
            </div>

            <div className="p-4 pt-0 border-t border-slate-100 mt-2">
              <div className="flex items-center justify-between pt-2 mb-3">
                <span className="text-xs text-slate-400">Preço Ref:</span>
                <span className="font-mono font-black text-slate-900 text-sm">
                  {formatCurrency(prod.referencePrice)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEdit(prod)}
                  className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl flex items-center justify-center gap-1 transition"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Editar</span>
                </button>

                <button
                  onClick={() => handleDelete(prod.id, prod.name)}
                  className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl transition"
                  title="Excluir"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Create / Edit Product */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-black text-slate-900">
                {editingProduct ? 'Editar Uniforme' : 'Novo Uniforme no Catálogo'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Nome do Produto *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Código SKU *</label>
                  <input
                    type="text"
                    required
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Setor</label>
                  <select
                    value={formData.sectorId}
                    onChange={(e) => setFormData({ ...formData, sectorId: e.target.value as any })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {sectors.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Categoria</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Modelagem / Público</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="unissex">Unissex</option>
                    <option value="masculino">Masculino</option>
                    <option value="feminino">Feminino</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Descrição Curta</label>
                <input
                  type="text"
                  required
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  placeholder="Resumo de 1 frase para os cards do catálogo..."
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Descrição Completa</label>
                <textarea
                  rows={2}
                  value={formData.fullDescription}
                  onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Tipo de Tecido & Composição</label>
                  <input
                    type="text"
                    required
                    value={formData.fabricType}
                    onChange={(e) => setFormData({ ...formData, fabricType: e.target.value })}
                    placeholder="Ex: Brim 100% Algodão 260g/m²"
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Aplicação Profissional</label>
                  <input
                    type="text"
                    required
                    value={formData.professionalApplication}
                    onChange={(e) => setFormData({ ...formData, professionalApplication: e.target.value })}
                    placeholder="Ex: Chefs, cozinheiros e confeiteiros"
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Cores (separadas por vírgula)</label>
                  <input
                    type="text"
                    value={formData.colors}
                    onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Tamanhos (separados por vírgula)</label>
                  <input
                    type="text"
                    value={formData.sizes}
                    onChange={(e) => setFormData({ ...formData, sizes: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Preço de Referência (R$)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.referencePrice}
                    onChange={(e) => setFormData({ ...formData, referencePrice: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Pedido Mínimo (peças)</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.minOrderQuantity}
                    onChange={(e) => setFormData({ ...formData, minOrderQuantity: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">URLs das Imagens (uma por linha)</label>
                <textarea
                  rows={2}
                  value={formData.images}
                  onChange={(e) => setFormData({ ...formData, images: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono resize-none"
                />
              </div>

              <div className="flex flex-wrap gap-4 pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    className="w-4 h-4 text-amber-600 rounded"
                  />
                  <span>Produto em Destaque na Vitrine</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="w-4 h-4 text-amber-600 rounded"
                  />
                  <span>Ativo para Venda</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={formData.showPricePublic}
                    onChange={(e) => setFormData({ ...formData, showPricePublic: e.target.checked })}
                    className="w-4 h-4 text-amber-600 rounded"
                  />
                  <span>Exibir Preço de Referência Publicamente</span>
                </label>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-xs"
                >
                  Salvar Uniforme
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
