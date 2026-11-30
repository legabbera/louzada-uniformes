import React, { useState } from 'react';
import { 
  LayoutDashboard, Users, Kanban, Handshake, ShoppingCart, 
  Receipt as ReceiptIcon, Package, FolderTree, MessageSquare, 
  Share2, BarChart3, Settings, LogOut, ExternalLink, Menu, 
  X, ChevronRight, Plus, Bell, Search, ShieldCheck, FileText
} from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { store } from '../services/store';

interface AdminLayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentPath,
  onNavigate,
  children,
}) => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const currentUser = store.getCurrentUser();

  const handleLogout = () => {
    store.logout();
    onNavigate('/login');
  };

  const navSections = [
    {
      title: 'Visão Geral',
      items: [
        { label: 'Dashboard & Indicadores', path: '/admin', icon: LayoutDashboard },
      ],
    },
    {
      title: 'Comercial & Vendas',
      items: [
        { label: 'Clientes & Contatos', path: '/admin/clientes', icon: Users },
        { label: 'CRM Funil (Kanban)', path: '/admin/crm', icon: Kanban },
        { label: 'Negociações', path: '/admin/negociacoes', icon: Handshake },
        { label: 'Controle de Vendas', path: '/admin/vendas', icon: ShoppingCart },
        { label: 'Notas de Serviço (A4/A5)', path: '/admin/notas-servico', icon: FileText },
        { label: 'Recibos Digitais (A4/A5)', path: '/admin/recibos', icon: ReceiptIcon },
      ],
    },
    {
      title: 'Produtos & Catálogo',
      items: [
        { label: 'Catálogo & Estoque', path: '/admin/produtos', icon: Package },
      ],
    },
    {
      title: 'Comunicação',
      items: [
        { label: 'Catálogos Compartilhados', path: '/admin/catalogos-compartilhados', icon: Share2 },
        { label: 'Central WhatsApp', path: '/admin/whatsapp', icon: MessageSquare },
      ],
    },
    {
      title: 'Gestão & Relatórios',
      items: [
        { label: 'Relatórios Comerciais', path: '/admin/relatorios', icon: BarChart3 },
        { label: 'Configurações da Empresa', path: '/admin/configuracoes', icon: Settings },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row antialiased">
      {/* Mobile Header Bar */}
      <div className="lg:hidden bg-[#0B192C] text-white p-4 flex items-center justify-between sticky top-0 z-40 border-b border-slate-800 no-print">
        <BrandLogo variant="light" size="sm" />
        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800"
          aria-label="Abrir menu lateral"
        >
          {mobileSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-[#0B192C] text-slate-300 flex flex-col justify-between transition-transform duration-300 ease-in-out border-r border-slate-800/80 no-print
        ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        lg:static lg:h-screen lg:shrink-0
      `}>
        {/* Top Logo */}
        <div>
          <div className="p-6 border-b border-slate-800/90 flex items-center justify-between">
            <BrandLogo variant="light" size="md" showTagline={true} />
            <button
              onClick={() => setMobileSidebarOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Links scrollable */}
          <div className="overflow-y-auto px-4 py-4 space-y-6 max-h-[calc(100vh-190px)] scrollbar-none">
            {navSections.map((sec, secIdx) => (
              <div key={secIdx} className="space-y-1.5">
                <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {sec.title}
                </div>
                {sec.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPath === item.path;

                  return (
                    <button
                      key={item.path}
                      onClick={() => {
                        setMobileSidebarOpen(false);
                        onNavigate(item.path);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                        isActive
                          ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                          : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                        <span>{item.label}</span>
                      </div>
                      {isActive && <ChevronRight className="w-3.5 h-3.5 text-slate-950" />}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Footer User Info */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-900/60 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold text-xs uppercase">
                {currentUser?.name?.charAt(0) || 'U'}
              </div>
              <div className="overflow-hidden">
                <div className="text-xs font-bold text-white truncate max-w-[130px]">
                  {currentUser?.name || 'Administrador'}
                </div>
                <div className="text-[10px] text-amber-400 capitalize">
                  {currentUser?.role === 'admin' ? 'Diretoria / Admin' : 'Consultor Comercial'}
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition"
              title="Encerrar Sessão"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => onNavigate('/')}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-slate-300 hover:text-white text-xs font-semibold transition border border-slate-700/60"
          >
            <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
            <span>Visualizar Site Público</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Header Controls */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="text-xs text-slate-400 hidden sm:block">
              Painel Louzada Uniformes / <strong className="text-slate-800 capitalize">{currentPath.replace('/admin', '') || 'Dashboard'}</strong>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => onNavigate('/admin/recibos?action=new')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition"
            >
              <ReceiptIcon className="w-3.5 h-3.5 text-amber-600" />
              <span>+ Novo Recibo</span>
            </button>

            <button
              onClick={() => onNavigate('/admin/crm?action=new')}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold rounded-xl shadow-xs transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Nova Negociação</span>
            </button>
          </div>
        </header>

        {/* Page Content Body */}
        <main className="p-4 sm:p-6 lg:p-8 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
};
