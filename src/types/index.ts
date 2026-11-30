export type SectorId = 'gastronomia' | 'saude' | 'corporativo' | 'operacional';

export interface Sector {
  id: SectorId;
  name: string;
  tagline: string;
  description: string;
  imageUrl: string;
  iconName: string;
}

export interface Category {
  id: string;
  name: string;
  sectorId: SectorId;
  description?: string;
}

export type GenderType = 'masculino' | 'feminino' | 'unissex';

export interface Product {
  id: string;
  sku: string;
  name: string;
  sectorId: SectorId;
  categoryId: string;
  categoryName?: string;
  gender: GenderType;
  shortDescription: string;
  fullDescription: string;
  professionalApplication: string;
  modeling: string; // e.g. "Slim fit confortável com recorte anatômico"
  fabricType: string; // e.g. "Sarja 100% Algodão com proteção química leve"
  colors: string[]; // e.g. ["Branco", "Preto", "Bordô"]
  sizes: string[]; // e.g. ["PP", "P", "M", "G", "GG", "XG"]
  images: string[];
  referencePrice: number;
  showPricePublic: boolean;
  isFeatured: boolean;
  isActive: boolean;
  allowQuote: boolean;
  minOrderQuantity: number;
  customizationOptions: string[]; // e.g. ["Bordado Computadorizado", "Silk Screen", "Transfer DTF"]
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string; // Contact person
  companyName: string;
  personType: 'pj' | 'pf';
  document: string; // CNPJ or CPF
  phone: string;
  whatsapp: string;
  email: string;
  address: {
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
  };
  sector: SectorId | 'outro';
  employeesCount: number;
  leadSource: 'whatsapp' | 'site' | 'indicacao' | 'google' | 'visita' | 'outro';
  notes: string;
  createdAt: string;
}

export type OpportunityStage = 
  | 'novo_contato'
  | 'primeiro_atendimento'
  | 'levantamento'
  | 'orcamento_elaboracao'
  | 'orcamento_enviado'
  | 'aguardando_retorno'
  | 'negociacao'
  | 'venda_fechada'
  | 'venda_perdida';

export interface OpportunityItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Opportunity {
  id: string;
  code: string;
  customerId: string;
  customerName: string;
  customerCompany: string;
  customerWhatsapp: string;
  assignedTo: string;
  stage: OpportunityStage;
  items: OpportunityItem[];
  estimatedValue: number;
  negotiatedValue: number;
  probability: number; // 0 - 100
  expectedCloseDate: string;
  openDate: string;
  lossReason?: string;
  notes: string;
  activitiesCount: number;
}

export type SaleStatus = 'aberto' | 'aguardando_pagamento' | 'parcialmente_pago' | 'pago' | 'cancelado';

export interface SaleItem {
  productId: string;
  productName: string;
  productSku: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Sale {
  id: string;
  saleNumber: string;
  customerId: string;
  customerName: string;
  customerCompany: string;
  customerDocument: string;
  date: string;
  seller: string;
  items: SaleItem[];
  subtotal: number;
  discount: number;
  total: number;
  paymentMethod: 'pix' | 'boleto' | 'cartao_credito' | 'transferencia' | 'dinheiro' | 'faturado';
  paymentCondition: string; // e.g. "Entrada 50% + 30 dias"
  paidAmount: number;
  pendingAmount: number;
  status: SaleStatus;
  notes: string;
  createdAt: string;
}

export interface Receipt {
  id: string;
  receiptNumber: string;
  issueDate: string;
  payerName: string;
  payerDocument: string;
  address: string;
  amount: number;
  amountInWords: string;
  description: string;
  referenceSaleId?: string;
  saleNumber?: string;
  paymentMethod: string;
  receivedBy: string;
  signature?: string;
  notes?: string;
  format: 'A4' | 'A5';
  createdAt: string;
}

export interface SharedCatalog {
  id: string;
  title: string;
  clientCompany: string;
  clientName: string;
  clientWhatsapp: string;
  productIds: string[];
  showPrices: boolean;
  discountPercent?: number;
  customMessage: string;
  validUntil: string;
  viewCount: number;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'vendedor';
  avatarUrl?: string;
  phone?: string;
}

export interface CompanySettings {
  name: string;
  legalName: string;
  cnpj: string;
  ie: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  website: string;
  tagline: string;
  receiptFooterNote: string;
}

export interface WhatsAppSettings {
  phoneNumber: string;
  defaultGreeting: string;
  quoteTemplate: string;
  receiptTemplate: string;
  catalogTemplate: string;
}

export interface ServiceNoteItem {
  id: string;
  itemNumber: number;
  description: string;
  categoryOrGender?: string;
  size?: string;
  quantity: number;
  unitPrice: number;
  total: number;
  notes?: string;
}

export interface ServiceNoteCompanyInfo {
  logoUrl?: string; // Logo em formato quadrado (aspect-square)
  activityDescription: string;
  phones: string;
  website: string;
  emails: string;
  cnpj: string;
  address: string;
  cityStateZip: string;
  badgeTitle: string;
}

export interface ServiceNote {
  id: string;
  noteNumber: string;
  issueDate: string;
  status: 'orcamento' | 'aprovado' | 'em_producao' | 'concluido' | 'cancelado';
  
  // Cliente
  customerId?: string;
  clientName: string;
  clientCnpjCpf?: string;
  clientIe?: string;
  clientAddress?: string;
  clientNeighborhood?: string;
  clientCity?: string;
  clientState?: string;
  clientZipCode?: string;
  clientPhone?: string;
  clientWhatsapp?: string;
  paymentMethodAndTerms: string;
  
  // Itens
  items: ServiceNoteItem[];
  subtotal: number;
  discount: number;
  total: number;
  
  // Empresa (editável)
  companyInfo: ServiceNoteCompanyInfo;
  
  // Observações adicionais (ex: bordado bolso, etc.)
  specialNotes?: string;
  
  // Assinaturas
  sellerName: string;
  buyerName: string;
  buyerRole?: string;
  format: 'A4' | 'A5';
  createdAt: string;
}

