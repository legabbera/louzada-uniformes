import React, { useState } from 'react';
import { useRouter } from './hooks/useRouter';
import { store } from './services/store';
import { Product } from './types';

// Layouts and Global Components
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { WhatsAppFloat } from './components/layout/WhatsAppFloat';
import { QuoteModal } from './components/modals/QuoteModal';
import { ProductDetailModal } from './components/modals/ProductDetailModal';
import { AdminLayout } from './layouts/AdminLayout';

// Public Pages
import { LandingPage } from './pages/public/LandingPage';
import { CatalogPage } from './pages/public/CatalogPage';
import { ClientCatalogView } from './pages/public/ClientCatalogView';

// Auth
import { LoginPage } from './pages/auth/LoginPage';

// Admin Pages
import { DashboardPage } from './pages/admin/DashboardPage';
import { CustomersPage } from './pages/admin/CustomersPage';
import { CrmKanbanPage } from './pages/admin/CrmKanbanPage';
import { OpportunitiesPage } from './pages/admin/OpportunitiesPage';
import { SalesPage } from './pages/admin/SalesPage';
import { ReceiptsPage } from './pages/admin/ReceiptsPage';
import { ServiceNotesPage } from './pages/admin/ServiceNotesPage';
import { ProductsPage } from './pages/admin/ProductsPage';
import { SharedCatalogsPage } from './pages/admin/SharedCatalogsPage';
import { WhatsAppCentralPage } from './pages/admin/WhatsAppCentralPage';
import { ReportsPage } from './pages/admin/ReportsPage';
import { SettingsPage } from './pages/admin/SettingsPage';

export function App() {
  const { cleanPath, queryParams, navigate } = useRouter();

  // Modals state
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProductForQuote, setSelectedProductForQuote] = useState<Product | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<Product | null>(null);

  const handleOpenQuoteModal = (product?: Product) => {
    setSelectedProductForQuote(product || null);
    setQuoteModalOpen(true);
  };

  const handleOpenProductDetail = (product: Product) => {
    setSelectedProductForDetail(product);
    setDetailModalOpen(true);
  };

  // Check if current route is an Admin route
  const isAdminRoute = cleanPath.startsWith('/admin');

  // Check auth for admin routes
  const currentUser = store.getCurrentUser();
  if (isAdminRoute && !currentUser) {
    return <LoginPage onLoginSuccess={() => navigate('/admin')} onNavigate={navigate} />;
  }

  // 1. Client Custom Catalog Presentation route (`#/catalogo-cliente/:id`)
  if (cleanPath.startsWith('/catalogo-cliente/')) {
    const catalogId = cleanPath.replace('/catalogo-cliente/', '');
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
        <ClientCatalogView catalogId={catalogId} onNavigate={navigate} />
        <Footer onNavigate={navigate} />
      </div>
    );
  }

  // 2. Auth Login page
  if (cleanPath === '/login') {
    return <LoginPage onLoginSuccess={() => navigate('/admin')} onNavigate={navigate} />;
  }

  // 3. Admin Area with AdminLayout
  if (isAdminRoute) {
    let adminContent = null;

    switch (cleanPath) {
      case '/admin/clientes':
        adminContent = <CustomersPage onNavigate={navigate} />;
        break;
      case '/admin/crm':
        adminContent = <CrmKanbanPage onNavigate={navigate} />;
        break;
      case '/admin/negociacoes':
        adminContent = <OpportunitiesPage onNavigate={navigate} />;
        break;
      case '/admin/vendas':
        adminContent = <SalesPage onNavigate={navigate} initialSaleId={queryParams.get('saleId')} />;
        break;
      case '/admin/recibos':
        adminContent = (
          <ReceiptsPage 
            onNavigate={navigate} 
            initialReceiptId={queryParams.get('receiptId')} 
            initialSaleId={queryParams.get('saleId')} 
          />
        );
        break;
      case '/admin/notas-servico':
        adminContent = (
          <ServiceNotesPage
            onNavigate={navigate}
            initialNoteId={queryParams.get('noteId')}
            openNewOnMount={queryParams.get('new') === 'true'}
          />
        );
        break;
      case '/admin/produtos':
        adminContent = <ProductsPage onNavigate={navigate} />;
        break;
      case '/admin/catalogos-compartilhados':
        adminContent = <SharedCatalogsPage onNavigate={navigate} />;
        break;
      case '/admin/whatsapp':
        adminContent = <WhatsAppCentralPage />;
        break;
      case '/admin/relatorios':
        adminContent = <ReportsPage />;
        break;
      case '/admin/configuracoes':
        adminContent = <SettingsPage />;
        break;
      case '/admin':
      default:
        adminContent = <DashboardPage onNavigate={navigate} />;
        break;
    }

    return (
      <AdminLayout currentPath={cleanPath} onNavigate={navigate}>
        {adminContent}
      </AdminLayout>
    );
  }

  // 4. Public Website (Landing or Catalog)
  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50">
      <Header
        onOpenQuoteModal={handleOpenQuoteModal}
        onNavigate={navigate}
        activePath={cleanPath}
      />

      <main className="flex-1">
        {cleanPath === '/catalogo' ? (
          <CatalogPage
            initialSector={queryParams.get('setor') as any}
            initialCategory={queryParams.get('categoria')}
            onOpenProductDetail={handleOpenProductDetail}
            onOpenQuoteModal={handleOpenQuoteModal}
            onNavigate={navigate}
          />
        ) : (
          <LandingPage
            onNavigate={navigate}
            onOpenQuoteModal={handleOpenQuoteModal}
            onOpenProductDetail={handleOpenProductDetail}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <WhatsAppFloat />

      {/* Global Modals */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        selectedProduct={selectedProductForQuote}
      />

      <ProductDetailModal
        product={selectedProductForDetail}
        isOpen={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        onRequestQuote={handleOpenQuoteModal}
      />
    </div>
  );
}
export default App;
