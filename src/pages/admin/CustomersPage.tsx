import React, { useState } from 'react';
import { 
  Users, Plus, Search, Phone, Mail, MessageCircle, 
  Building2, MapPin, Eye, Edit2, Trash2, X, Check, ArrowRight,
  Receipt, ShoppingCart, Calendar, UserCheck
} from 'lucide-react';
import { store } from '../../services/store';
import { Customer, SectorId } from '../../types';
import { formatDocument, formatPhone, formatDate, formatCurrency, buildWhatsAppLink } from '../../utils/formatters';

interface CustomersPageProps {
  onNavigate: (path: string) => void;
}

export const CustomersPage: React.FC<CustomersPageProps> = ({ onNavigate }) => {
  const [customers, setCustomers] = useState<Customer[]>(() => store.getCustomers());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    personType: 'pj' as 'pj' | 'pf',
    document: '',
    phone: '',
    whatsapp: '',
    email: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '',
    sector: 'corporativo' as SectorId,
    employeesCount: '20',
    leadSource: 'site' as any,
    notes: '',
  });

  const refreshList = () => {
    setCustomers(store.getCustomers());
  };

  const handleOpenNew = () => {
    setEditingCustomer(null);
    setFormData({
      name: '',
      companyName: '',
      personType: 'pj',
      document: '',
      phone: '',
      whatsapp: '',
      email: '',
      street: '',
      number: '',
      complement: '',
      neighborhood: '',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '',
      sector: 'corporativo',
      employeesCount: '20',
      leadSource: 'site',
      notes: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (c: Customer) => {
    setEditingCustomer(c);
    setFormData({
      name: c.name,
      companyName: c.companyName,
      personType: c.personType,
      document: c.document,
      phone: c.phone,
      whatsapp: c.whatsapp,
      email: c.email,
      street: c.address.street,
      number: c.address.number,
      complement: c.address.complement || '',
      neighborhood: c.address.neighborhood,
      city: c.address.city,
      state: c.address.state,
      zipCode: c.address.zipCode,
      sector: c.sector as any,
      employeesCount: c.employeesCount.toString(),
      leadSource: c.leadSource,
      notes: c.notes,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Deseja realmente remover o cliente "${name}"?`)) {
      store.deleteCustomer(id);
      refreshList();
      if (selectedCustomer?.id === id) setSelectedCustomer(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    store.saveCustomer({
      id: editingCustomer?.id,
      name: formData.name,
      companyName: formData.companyName,
      personType: formData.personType,
      document: formData.document,
      phone: formData.phone,
      whatsapp: formData.whatsapp,
      email: formData.email,
      address: {
        street: formData.street,
        number: formData.number,
        complement: formData.complement,
        neighborhood: formData.neighborhood,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
      },
      sector: formData.sector,
      employeesCount: parseInt(formData.employeesCount) || 1,
      leadSource: formData.leadSource,
      notes: formData.notes,
    });

    setIsModalOpen(false);
    refreshList();
  };

  // Filtered customers
  const filteredCustomers = customers.filter(c => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.companyName.toLowerCase().includes(q) ||
      c.document.includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.whatsapp.includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Header & Search */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Gestão de Clientes & Empresas
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Cadastros comerciais completos, dados fiscais e histórico unificado de vendas.
          </p>
        </div>

        <button
          onClick={handleOpenNew}
          className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-xs transition"
        >
          <Plus className="w-4 h-4" />
          <span>Cadastrar Novo Cliente</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          <input
            type="text"
            placeholder="Buscar por nome da empresa, responsável, CNPJ, telefone ou e-mail..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>

      {/* Main Customers Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-5">Empresa / Razão Social</th>
                <th className="py-3.5 px-5">Responsável</th>
                <th className="py-3.5 px-5">CNPJ / CPF</th>
                <th className="py-3.5 px-5">Contato & WhatsApp</th>
                <th className="py-3.5 px-5">Setor</th>
                <th className="py-3.5 px-5">Cidade/UF</th>
                <th className="py-3.5 px-5 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    Nenhum cliente encontrado com os critérios de busca.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((cust) => (
                  <tr key={cust.id} className="hover:bg-slate-50/80 transition group">
                    <td className="py-3.5 px-5">
                      <div className="font-bold text-slate-900 group-hover:text-amber-600 transition">
                        {cust.companyName}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {cust.employeesCount} funcionários aprox.
                      </div>
                    </td>

                    <td className="py-3.5 px-5">
                      <div className="font-semibold text-slate-800">{cust.name}</div>
                      <div className="text-[11px] text-slate-400">{cust.email}</div>
                    </td>

                    <td className="py-3.5 px-5 font-mono text-[11px] text-slate-600">
                      {formatDocument(cust.document) || '—'}
                    </td>

                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-700">{formatPhone(cust.whatsapp || cust.phone)}</span>
                        {cust.whatsapp && (
                          <a
                            href={buildWhatsAppLink(cust.whatsapp, `Olá ${cust.name}, falo da Louzada Uniformes!`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 rounded-md bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white transition"
                            title="Conversar no WhatsApp"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-5 capitalize">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                        {cust.sector}
                      </span>
                    </td>

                    <td className="py-3.5 px-5 text-slate-600">
                      {cust.address.city}/{cust.address.state}
                    </td>

                    <td className="py-3.5 px-5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedCustomer(cust)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition"
                          title="Ver Ficha Completa e Histórico"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleOpenEdit(cust)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-slate-100 transition"
                          title="Editar Cadastro"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleDelete(cust.id, cust.companyName)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-slate-100 transition"
                          title="Remover"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Client Details & History (Section 7.2) */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 animate-in zoom-in-95">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                  Ficha do Cliente #{selectedCustomer.id.slice(-4)}
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-1">{selectedCustomer.companyName}</h3>
                <p className="text-xs text-slate-500">Contato principal: {selectedCustomer.name}</p>
              </div>

              <button
                onClick={() => setSelectedCustomer(null)}
                className="text-slate-400 hover:text-slate-700 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Contact & Fiscal grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Documento:</span>
                <span className="font-mono font-bold text-slate-800">{formatDocument(selectedCustomer.document) || 'Não informado'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">WhatsApp:</span>
                <span className="font-semibold text-slate-800">{formatPhone(selectedCustomer.whatsapp)}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">E-mail:</span>
                <span className="font-semibold text-slate-800 break-all">{selectedCustomer.email || '—'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Setor:</span>
                <span className="font-semibold text-slate-800 capitalize">{selectedCustomer.sector}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Origem:</span>
                <span className="font-semibold text-slate-800 capitalize">{selectedCustomer.leadSource}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Cadastrado em:</span>
                <span className="font-semibold text-slate-800">{formatDate(selectedCustomer.createdAt)}</span>
              </div>
            </div>

            {/* Address */}
            <div className="text-xs text-slate-600">
              <strong className="text-slate-900">Endereço de Entrega: </strong>
              {selectedCustomer.address.street ? (
                `${selectedCustomer.address.street}, ${selectedCustomer.address.number} - ${selectedCustomer.address.neighborhood}, ${selectedCustomer.address.city}/${selectedCustomer.address.state} - CEP: ${selectedCustomer.address.zipCode}`
              ) : (
                'Endereço ainda não preenchido'
              )}
            </div>

            {/* Associated Sales */}
            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-2 flex items-center gap-1.5">
                <ShoppingCart className="w-4 h-4 text-amber-600" />
                <span>Histórico de Vendas Concluídas</span>
              </h4>
              {store.getSales().filter(s => s.customerId === selectedCustomer.id).length === 0 ? (
                <div className="p-3 bg-slate-50 text-slate-500 rounded-xl text-xs text-center">
                  Nenhuma venda formalizada para este cliente até o momento.
                </div>
              ) : (
                <div className="space-y-2">
                  {store.getSales().filter(s => s.customerId === selectedCustomer.id).map(sale => (
                    <div key={sale.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-bold text-slate-900">{sale.saleNumber} — {formatDate(sale.date)}</div>
                        <div className="text-[11px] text-slate-500">{sale.items.length} itens • {sale.paymentCondition}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono font-bold text-slate-900">{formatCurrency(sale.total)}</div>
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                          {sale.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
              <button
                onClick={() => {
                  const url = buildWhatsAppLink(selectedCustomer.whatsapp, `Olá ${selectedCustomer.name}!`);
                  window.open(url, '_blank');
                }}
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Conversar no WhatsApp</span>
              </button>
              <button
                onClick={() => setSelectedCustomer(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Create / Edit Customer */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-black text-slate-900">
                {editingCustomer ? 'Editar Cadastro do Cliente' : 'Cadastrar Novo Cliente'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Tipo de Pessoa</label>
                  <select
                    value={formData.personType}
                    onChange={(e) => setFormData({ ...formData, personType: e.target.value as any })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="pj">Pessoa Jurídica (PJ / Empresa)</option>
                    <option value="pf">Pessoa Física (PF)</option>
                  </select>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                    {formData.personType === 'pj' ? 'CNPJ *' : 'CPF *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={formData.personType === 'pj' ? '00.000.000/0000-00' : '000.000.000-00'}
                    value={formData.document}
                    onChange={(e) => setFormData({ ...formData, document: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Razão Social / Nome da Empresa *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Restaurante Sabor & Arte Ltda"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Nome do Contato / Responsável *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Carlos Silva"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">WhatsApp / Telefone *</label>
                  <input
                    type="tel"
                    required
                    placeholder="(11) 98765-4321"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">E-mail Comercial</label>
                  <input
                    type="email"
                    placeholder="compras@empresa.com.br"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Setor de Atuação</label>
                  <select
                    value={formData.sector}
                    onChange={(e) => setFormData({ ...formData, sector: e.target.value as any })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="gastronomia">Gastronomia & Hotelaria</option>
                    <option value="saude">Saúde, Estética & Bem-Estar</option>
                    <option value="corporativo">Corporativo & Varejo</option>
                    <option value="operacional">Indústria & Logística</option>
                  </select>
                </div>
              </div>

              {/* Address Fields */}
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Cidade</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">UF</label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl uppercase font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">Observações Comerciais</label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Detalhes de preferências de tecido, cores da marca ou prazos..."
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl resize-none"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-xs"
                >
                  Salvar Cliente
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
