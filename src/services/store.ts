import { 
  Product, Customer, Opportunity, Sale, Receipt, SharedCatalog, 
  CompanySettings, WhatsAppSettings, User, OpportunityStage, Sector, Category, ServiceNote
} from '../types';
import { 
  INITIAL_SECTORS, INITIAL_CATEGORIES, INITIAL_PRODUCTS, 
  INITIAL_CUSTOMERS, INITIAL_OPPORTUNITIES, INITIAL_SALES, 
  INITIAL_RECEIPTS, INITIAL_SHARED_CATALOGS, INITIAL_USERS, 
  INITIAL_COMPANY_SETTINGS, INITIAL_WHATSAPP_SETTINGS, INITIAL_SERVICE_NOTES 
} from '../data/mockData';

const STORAGE_KEYS = {
  PRODUCTS: 'louzada_products_gastronomia_v2',
  CUSTOMERS: 'louzada_customers_v1',
  OPPORTUNITIES: 'louzada_opportunities_v1',
  SALES: 'louzada_sales_v1',
  RECEIPTS: 'louzada_receipts_v1',
  SERVICE_NOTES: 'louzada_service_notes_v1',
  SHARED_CATALOGS: 'louzada_shared_catalogs_v1',
  SETTINGS_COMPANY: 'louzada_settings_company_v1',
  SETTINGS_WHATSAPP: 'louzada_settings_whatsapp_v1',
  AUTH_USER: 'louzada_auth_user_v1',
};

class Store {
  private listeners: Set<() => void> = new Set();

  private load<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.warn(`Erro ao carregar do storage (${key}):`, e);
      return defaultValue;
    }
  }

  private save<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      this.notify();
    } catch (e) {
      console.error(`Erro ao salvar no storage (${key}):`, e);
    }
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }

  // --- Sectors & Categories (Readonly) ---
  public getSectors(): Sector[] {
    return INITIAL_SECTORS;
  }

  public getCategories(): Category[] {
    return INITIAL_CATEGORIES;
  }

  // --- Auth & Session ---
  public getCurrentUser(): User | null {
    return this.load<User | null>(STORAGE_KEYS.AUTH_USER, INITIAL_USERS[0]); // Defaults to logged in admin for demonstration
  }

  public login(email: string, _password?: string): boolean {
    const user = INITIAL_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      this.save(STORAGE_KEYS.AUTH_USER, user);
      return true;
    }
    // Fallback demo user
    const customUser: User = {
      id: 'usr-' + Date.now(),
      name: email.split('@')[0],
      email: email,
      role: email.includes('admin') ? 'admin' : 'vendedor',
    };
    this.save(STORAGE_KEYS.AUTH_USER, customUser);
    return true;
  }

  public loginAsAdmin(): void {
    this.save(STORAGE_KEYS.AUTH_USER, INITIAL_USERS[0]);
  }

  public loginAsSeller(): void {
    this.save(STORAGE_KEYS.AUTH_USER, INITIAL_USERS[1]);
  }

  public logout(): void {
    this.save(STORAGE_KEYS.AUTH_USER, null);
  }

  // --- Products CRUD ---
  public getProducts(): Product[] {
    return this.load<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  }

  public getProductById(id: string): Product | undefined {
    return this.getProducts().find(p => p.id === id);
  }

  public saveProduct(product: Partial<Product> & { name: string; sectorId: any; categoryId: string }): Product {
    const products = this.getProducts();
    const existingIndex = products.findIndex(p => p.id === product.id);

    if (existingIndex >= 0) {
      const updated: Product = {
        ...products[existingIndex],
        ...product,
      };
      products[existingIndex] = updated;
      this.save(STORAGE_KEYS.PRODUCTS, products);
      return updated;
    } else {
      const cat = INITIAL_CATEGORIES.find(c => c.id === product.categoryId);
      const newProduct: Product = {
        id: 'prod-' + Date.now(),
        sku: product.sku || `LOU-${Math.floor(1000 + Math.random() * 9000)}`,
        name: product.name,
        sectorId: product.sectorId,
        categoryId: product.categoryId,
        categoryName: cat?.name || 'Geral',
        gender: product.gender || 'unissex',
        shortDescription: product.shortDescription || '',
        fullDescription: product.fullDescription || '',
        professionalApplication: product.professionalApplication || '',
        modeling: product.modeling || 'Confortável padrão',
        fabricType: product.fabricType || 'Tecido profissional resistente',
        colors: product.colors || ['Branco', 'Preto', 'Azul Marinho'],
        sizes: product.sizes || ['P', 'M', 'G', 'GG'],
        images: product.images && product.images.length > 0 ? product.images : [
          'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80'
        ],
        referencePrice: product.referencePrice || 0,
        showPricePublic: product.showPricePublic ?? true,
        isFeatured: product.isFeatured ?? false,
        isActive: product.isActive ?? true,
        allowQuote: product.allowQuote ?? true,
        minOrderQuantity: product.minOrderQuantity || 5,
        customizationOptions: product.customizationOptions || ['Bordado de Logo', 'Silk Screen'],
        createdAt: new Date().toISOString(),
      };
      products.unshift(newProduct);
      this.save(STORAGE_KEYS.PRODUCTS, products);
      return newProduct;
    }
  }

  public deleteProduct(id: string): void {
    const products = this.getProducts().filter(p => p.id !== id);
    this.save(STORAGE_KEYS.PRODUCTS, products);
  }

  // --- Customers CRUD ---
  public getCustomers(): Customer[] {
    return this.load<Customer[]>(STORAGE_KEYS.CUSTOMERS, INITIAL_CUSTOMERS);
  }

  public getCustomerById(id: string): Customer | undefined {
    return this.getCustomers().find(c => c.id === id);
  }

  public saveCustomer(customer: Partial<Customer> & { name: string; companyName: string }): Customer {
    const customers = this.getCustomers();
    const existingIndex = customers.findIndex(c => c.id === customer.id);

    if (existingIndex >= 0) {
      const updated: Customer = {
        ...customers[existingIndex],
        ...customer,
      };
      customers[existingIndex] = updated;
      this.save(STORAGE_KEYS.CUSTOMERS, customers);
      return updated;
    } else {
      const newCustomer: Customer = {
        id: 'cust-' + Date.now(),
        name: customer.name,
        companyName: customer.companyName,
        personType: customer.personType || 'pj',
        document: customer.document || '',
        phone: customer.phone || '',
        whatsapp: customer.whatsapp || '',
        email: customer.email || '',
        address: customer.address || {
          street: '',
          number: '',
          neighborhood: '',
          city: 'São Paulo',
          state: 'SP',
          zipCode: '',
        },
        sector: customer.sector || 'corporativo',
        employeesCount: customer.employeesCount || 10,
        leadSource: customer.leadSource || 'site',
        notes: customer.notes || '',
        createdAt: new Date().toISOString(),
      };
      customers.unshift(newCustomer);
      this.save(STORAGE_KEYS.CUSTOMERS, customers);
      return newCustomer;
    }
  }

  public deleteCustomer(id: string): void {
    const customers = this.getCustomers().filter(c => c.id !== id);
    this.save(STORAGE_KEYS.CUSTOMERS, customers);
  }

  // --- Opportunities / CRM Funnel ---
  public getOpportunities(): Opportunity[] {
    return this.load<Opportunity[]>(STORAGE_KEYS.OPPORTUNITIES, INITIAL_OPPORTUNITIES);
  }

  public getOpportunityById(id: string): Opportunity | undefined {
    return this.getOpportunities().find(o => o.id === id);
  }

  public saveOpportunity(opportunity: Partial<Opportunity>): Opportunity {
    const opps = this.getOpportunities();
    const existingIndex = opps.findIndex(o => o.id === opportunity.id);

    if (existingIndex >= 0) {
      const updated: Opportunity = {
        ...opps[existingIndex],
        ...opportunity,
      };
      opps[existingIndex] = updated;
      this.save(STORAGE_KEYS.OPPORTUNITIES, opps);
      return updated;
    } else {
      const count = opps.length + 100;
      const newOpp: Opportunity = {
        id: 'opp-' + Date.now(),
        code: `OPP-2026-${count.toString().padStart(3, '0')}`,
        customerId: opportunity.customerId || '',
        customerName: opportunity.customerName || 'Novo Cliente',
        customerCompany: opportunity.customerCompany || 'Empresa',
        customerWhatsapp: opportunity.customerWhatsapp || '',
        assignedTo: opportunity.assignedTo || 'Roberto Louzada',
        stage: opportunity.stage || 'novo_contato',
        items: opportunity.items || [],
        estimatedValue: opportunity.estimatedValue || 0,
        negotiatedValue: opportunity.negotiatedValue || opportunity.estimatedValue || 0,
        probability: opportunity.probability || 30,
        expectedCloseDate: opportunity.expectedCloseDate || new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
        openDate: new Date().toISOString().split('T')[0],
        notes: opportunity.notes || '',
        activitiesCount: 1,
      };
      opps.unshift(newOpp);
      this.save(STORAGE_KEYS.OPPORTUNITIES, opps);
      return newOpp;
    }
  }

  public updateOpportunityStage(id: string, stage: OpportunityStage): void {
    const opps = this.getOpportunities();
    const target = opps.find(o => o.id === id);
    if (target) {
      target.stage = stage;
      if (stage === 'venda_fechada') {
        target.probability = 100;
      } else if (stage === 'venda_perdida') {
        target.probability = 0;
      }
      this.save(STORAGE_KEYS.OPPORTUNITIES, opps);
    }
  }

  public convertOpportunityToSale(opportunityId: string): Sale | null {
    const opp = this.getOpportunityById(opportunityId);
    if (!opp) return null;

    const customer = this.getCustomerById(opp.customerId);
    const sales = this.getSales();
    const count = sales.length + 42;

    const newSale: Sale = {
      id: 'sale-' + Date.now(),
      saleNumber: `VEN-2026-${count.toString().padStart(4, '0')}`,
      customerId: opp.customerId,
      customerName: opp.customerName,
      customerCompany: opp.customerCompany,
      customerDocument: customer?.document || '',
      date: new Date().toISOString().split('T')[0],
      seller: opp.assignedTo,
      items: opp.items.map(it => ({
        productId: it.productId,
        productName: it.productName,
        productSku: 'SKU-' + it.productId.slice(0, 4).toUpperCase(),
        quantity: it.quantity,
        unitPrice: it.unitPrice,
        total: it.subtotal,
      })),
      subtotal: opp.estimatedValue,
      discount: Math.max(0, opp.estimatedValue - opp.negotiatedValue),
      total: opp.negotiatedValue,
      paymentMethod: 'pix',
      paymentCondition: 'Entrada 50% + Saldo na Entrega',
      paidAmount: 0,
      pendingAmount: opp.negotiatedValue,
      status: 'aguardando_pagamento',
      notes: `Venda gerada a partir da oportunidade ${opp.code}. ${opp.notes}`,
      createdAt: new Date().toISOString(),
    };

    sales.unshift(newSale);
    this.save(STORAGE_KEYS.SALES, sales);

    // Update opportunity stage
    this.updateOpportunityStage(opportunityId, 'venda_fechada');

    return newSale;
  }

  // --- Sales ---
  public getSales(): Sale[] {
    return this.load<Sale[]>(STORAGE_KEYS.SALES, INITIAL_SALES);
  }

  public getSaleById(id: string): Sale | undefined {
    return this.getSales().find(s => s.id === id);
  }

  public saveSale(sale: Partial<Sale>): Sale {
    const sales = this.getSales();
    const existingIndex = sales.findIndex(s => s.id === sale.id);

    if (existingIndex >= 0) {
      const updated: Sale = {
        ...sales[existingIndex],
        ...sale,
      };
      // Recalculate status
      if (updated.paidAmount >= updated.total) {
        updated.status = 'pago';
        updated.pendingAmount = 0;
      } else if (updated.paidAmount > 0) {
        updated.status = 'parcialmente_pago';
        updated.pendingAmount = updated.total - updated.paidAmount;
      } else {
        updated.pendingAmount = updated.total;
      }
      sales[existingIndex] = updated;
      this.save(STORAGE_KEYS.SALES, sales);
      return updated;
    } else {
      const count = sales.length + 42;
      const total = sale.total || 0;
      const paid = sale.paidAmount || 0;
      const newSale: Sale = {
        id: 'sale-' + Date.now(),
        saleNumber: `VEN-2026-${count.toString().padStart(4, '0')}`,
        customerId: sale.customerId || '',
        customerName: sale.customerName || 'Cliente',
        customerCompany: sale.customerCompany || 'Empresa',
        customerDocument: sale.customerDocument || '',
        date: sale.date || new Date().toISOString().split('T')[0],
        seller: sale.seller || 'Roberto Louzada',
        items: sale.items || [],
        subtotal: sale.subtotal || total,
        discount: sale.discount || 0,
        total: total,
        paymentMethod: sale.paymentMethod || 'pix',
        paymentCondition: sale.paymentCondition || 'À vista',
        paidAmount: paid,
        pendingAmount: Math.max(0, total - paid),
        status: paid >= total ? 'pago' : paid > 0 ? 'parcialmente_pago' : 'aguardando_pagamento',
        notes: sale.notes || '',
        createdAt: new Date().toISOString(),
      };
      sales.unshift(newSale);
      this.save(STORAGE_KEYS.SALES, sales);
      return newSale;
    }
  }

  // --- Receipts Module ---
  public getReceipts(): Receipt[] {
    return this.load<Receipt[]>(STORAGE_KEYS.RECEIPTS, INITIAL_RECEIPTS);
  }

  public getReceiptById(id: string): Receipt | undefined {
    return this.getReceipts().find(r => r.id === id);
  }

  public getNextReceiptNumber(): string {
    const receipts = this.getReceipts();
    const count = receipts.length + 130;
    return `REC-2026-${count.toString().padStart(4, '0')}`;
  }

  public saveReceipt(receipt: Partial<Receipt>): Receipt {
    const receipts = this.getReceipts();
    const existingIndex = receipts.findIndex(r => r.id === receipt.id);

    if (existingIndex >= 0) {
      const updated: Receipt = {
        ...receipts[existingIndex],
        ...receipt,
      };
      receipts[existingIndex] = updated;
      this.save(STORAGE_KEYS.RECEIPTS, receipts);
      return updated;
    } else {
      const newReceipt: Receipt = {
        id: 'rec-' + Date.now(),
        receiptNumber: receipt.receiptNumber || this.getNextReceiptNumber(),
        issueDate: receipt.issueDate || new Date().toISOString().split('T')[0],
        payerName: receipt.payerName || '',
        payerDocument: receipt.payerDocument || '',
        address: receipt.address || '',
        amount: receipt.amount || 0,
        amountInWords: receipt.amountInWords || '',
        description: receipt.description || '',
        referenceSaleId: receipt.referenceSaleId,
        saleNumber: receipt.saleNumber,
        paymentMethod: receipt.paymentMethod || 'Pix',
        receivedBy: receipt.receivedBy || 'Roberto Louzada - Louzada Uniformes',
        signature: receipt.signature || 'Roberto Louzada',
        notes: receipt.notes || '',
        format: receipt.format || 'A4',
        createdAt: new Date().toISOString(),
      };
      receipts.unshift(newReceipt);
      this.save(STORAGE_KEYS.RECEIPTS, receipts);

      // If tied to a sale, update sale paid amount
      if (receipt.referenceSaleId && receipt.amount) {
        const sale = this.getSaleById(receipt.referenceSaleId);
        if (sale) {
          const newPaid = (sale.paidAmount || 0) + receipt.amount;
          this.saveSale({
            id: sale.id,
            paidAmount: newPaid,
          });
        }
      }

      return newReceipt;
    }
  }

  public deleteReceipt(id: string): void {
    const receipts = this.getReceipts().filter(r => r.id !== id);
    this.save(STORAGE_KEYS.RECEIPTS, receipts);
  }

  // --- Service Notes Module ---
  public getServiceNotes(): ServiceNote[] {
    return this.load<ServiceNote[]>(STORAGE_KEYS.SERVICE_NOTES, INITIAL_SERVICE_NOTES);
  }

  public getServiceNoteById(id: string): ServiceNote | undefined {
    return this.getServiceNotes().find(n => n.id === id);
  }

  public getNextServiceNoteNumber(): string {
    const notes = this.getServiceNotes();
    const count = notes.length + 1;
    return `ORÇ-2026-${count.toString().padStart(3, '0')}`;
  }

  public saveServiceNote(note: Partial<ServiceNote>): ServiceNote {
    const notes = this.getServiceNotes();
    const existingIndex = notes.findIndex(n => n.id === note.id);

    if (existingIndex >= 0) {
      const updated: ServiceNote = {
        ...notes[existingIndex],
        ...note,
      } as ServiceNote;
      notes[existingIndex] = updated;
      this.save(STORAGE_KEYS.SERVICE_NOTES, notes);
      return updated;
    } else {
      const items = note.items || [];
      const subtotal = items.reduce((sum, it) => sum + (it.total || 0), 0);
      const discount = note.discount || 0;
      const total = Math.max(0, subtotal - discount);

      const newNote: ServiceNote = {
        id: 'note-' + Date.now(),
        noteNumber: note.noteNumber || this.getNextServiceNoteNumber(),
        issueDate: note.issueDate || new Date().toISOString().split('T')[0],
        status: note.status || 'orcamento',
        customerId: note.customerId,
        clientName: note.clientName || 'Cliente',
        clientCnpjCpf: note.clientCnpjCpf || '',
        clientIe: note.clientIe || '',
        clientAddress: note.clientAddress || '',
        clientNeighborhood: note.clientNeighborhood || '',
        clientCity: note.clientCity || 'Itaboraí',
        clientState: note.clientState || 'RJ',
        clientZipCode: note.clientZipCode || '',
        clientPhone: note.clientPhone || '',
        clientWhatsapp: note.clientWhatsapp || '',
        paymentMethodAndTerms: note.paymentMethodAndTerms || 'À combinar',
        items: items,
        subtotal: subtotal,
        discount: discount,
        total: total,
        companyInfo: note.companyInfo || {
          logoUrl: '/logo-louzada.png',
          activityDescription: 'Confecção de Uniformes, Roupas e Acessórios',
          phones: '21 976295917',
          website: 'www.louzadauniformes.com.br',
          emails: 'contato@louzadauniformes.com.br - jane.louzadauniforme@gmail.com',
          cnpj: '24.331.833/0001-01',
          address: 'Rua 14, Lote 758, Quadra 26 - Aldeia da Prata',
          cityStateZip: 'Itaboraí - RJ - CEP 24.858-036',
          badgeTitle: 'ORÇ',
        },
        specialNotes: note.specialNotes || '',
        sellerName: note.sellerName || 'FC Louzada',
        buyerName: note.buyerName || 'Vemont',
        buyerRole: note.buyerRole || 'COMPRAS',
        format: note.format || 'A4',
        createdAt: new Date().toISOString(),
      };
      notes.unshift(newNote);
      this.save(STORAGE_KEYS.SERVICE_NOTES, notes);
      return newNote;
    }
  }

  public deleteServiceNote(id: string): void {
    const notes = this.getServiceNotes().filter(n => n.id !== id);
    this.save(STORAGE_KEYS.SERVICE_NOTES, notes);
  }

  // --- Shared Catalogs ---
  public getSharedCatalogs(): SharedCatalog[] {
    return this.load<SharedCatalog[]>(STORAGE_KEYS.SHARED_CATALOGS, INITIAL_SHARED_CATALOGS);
  }

  public getSharedCatalogById(id: string): SharedCatalog | undefined {
    return this.getSharedCatalogs().find(c => c.id === id);
  }

  public saveSharedCatalog(catalog: Partial<SharedCatalog>): SharedCatalog {
    const list = this.getSharedCatalogs();
    const existingIndex = list.findIndex(c => c.id === catalog.id);

    if (existingIndex >= 0) {
      const updated: SharedCatalog = {
        ...list[existingIndex],
        ...catalog,
      };
      list[existingIndex] = updated;
      this.save(STORAGE_KEYS.SHARED_CATALOGS, list);
      return updated;
    } else {
      const newCat: SharedCatalog = {
        id: 'cat-share-' + Date.now(),
        title: catalog.title || 'Apresentação de Uniformes Personalizada',
        clientCompany: catalog.clientCompany || 'Cliente',
        clientName: catalog.clientName || 'Responsável',
        clientWhatsapp: catalog.clientWhatsapp || '',
        productIds: catalog.productIds || [],
        showPrices: catalog.showPrices ?? true,
        discountPercent: catalog.discountPercent || 0,
        customMessage: catalog.customMessage || '',
        validUntil: catalog.validUntil || new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
        viewCount: 0,
        createdAt: new Date().toISOString(),
      };
      list.unshift(newCat);
      this.save(STORAGE_KEYS.SHARED_CATALOGS, list);
      return newCat;
    }
  }

  public incrementCatalogView(id: string): void {
    const list = this.getSharedCatalogs();
    const item = list.find(c => c.id === id);
    if (item) {
      item.viewCount = (item.viewCount || 0) + 1;
      this.save(STORAGE_KEYS.SHARED_CATALOGS, list);
    }
  }

  // --- Settings ---
  public getCompanySettings(): CompanySettings {
    return this.load<CompanySettings>(STORAGE_KEYS.SETTINGS_COMPANY, INITIAL_COMPANY_SETTINGS);
  }

  public saveCompanySettings(settings: CompanySettings): void {
    this.save(STORAGE_KEYS.SETTINGS_COMPANY, settings);
  }

  public getWhatsAppSettings(): WhatsAppSettings {
    return this.load<WhatsAppSettings>(STORAGE_KEYS.SETTINGS_WHATSAPP, INITIAL_WHATSAPP_SETTINGS);
  }

  public saveWhatsAppSettings(settings: WhatsAppSettings): void {
    this.save(STORAGE_KEYS.SETTINGS_WHATSAPP, settings);
  }

  // --- Reset to Initial Data (for demo testing) ---
  public resetToDefaults(): void {
    localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
    localStorage.removeItem(STORAGE_KEYS.CUSTOMERS);
    localStorage.removeItem(STORAGE_KEYS.OPPORTUNITIES);
    localStorage.removeItem(STORAGE_KEYS.SALES);
    localStorage.removeItem(STORAGE_KEYS.RECEIPTS);
    localStorage.removeItem(STORAGE_KEYS.SHARED_CATALOGS);
    localStorage.removeItem(STORAGE_KEYS.SETTINGS_COMPANY);
    localStorage.removeItem(STORAGE_KEYS.SETTINGS_WHATSAPP);
    this.notify();
  }
}

export const store = new Store();
