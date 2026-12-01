import React from 'react';
import { 
  ArrowRight, ShieldCheck, Sparkles, CheckCircle2, 
  Users2, Award, Zap, PhoneCall,
  UtensilsCrossed, ChevronRight, MessageCircle, Star, Flame, Coffee, Wine, ChefHat
} from 'lucide-react';
import { store } from '../../services/store';
import { Product } from '../../types';
import { formatCurrency, buildWhatsAppLink } from '../../utils/formatters';

interface LandingPageProps {
  onNavigate: (path: string) => void;
  onOpenQuoteModal: (product?: Product) => void;
  onOpenProductDetail: (product: Product) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigate,
  onOpenQuoteModal,
  onOpenProductDetail,
}) => {
  const featuredProducts = store
    .getProducts()
    .filter(p => p.isFeatured && p.isActive && p.sectorId === 'gastronomia')
    .slice(0, 6);
  const company = store.getCompanySettings();

  const handleWhatsAppDirect = () => {
    const msg = 'Olá! Acessei o site da Louzada Uniformes e gostaria de solicitar uma proposta comercial de uniformes para gastronomia.';
    window.open(buildWhatsAppLink(company.whatsapp, msg), '_blank');
  };

  // Linhas dedicadas exclusivamente à Gastronomia & Hotelaria
  const gastronomyLines = [
    {
      id: 'cat-dolmas',
      badge: 'Linha 01 • Cozinha Quente',
      title: 'Dólmãs & Jalecos de Chef',
      description: 'Corte anatômico com tecidos respiráveis que dissipam calor, botões embutidos e resistência a lavagens industriais.',
      imageUrl: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=80',
      icon: ChefHat,
    },
    {
      id: 'cat-aventais',
      badge: 'Linha 02 • Bar & Bistrô',
      title: 'Aventais em Lona & Couro',
      description: 'Estilo artesanal e sofisticado com alças cruzadas reguláveis, mosquetões metálicos e bolsos utilitários reforçados.',
      imageUrl: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80',
      icon: Coffee,
    },
    {
      id: 'cat-salao',
      badge: 'Linha 03 • Salão & Recepção',
      title: 'Camisas & Polos de Salão',
      description: 'Elegância para garçons, maitres, sommeliers e atendentes com tecidos Easy Care de fácil passadoria e caimento impecável.',
      imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80',
      icon: Wine,
    },
    {
      id: 'cat-calcas-chef',
      badge: 'Linha 04 • Brigada & Confeitaria',
      title: 'Calças Conforto Cozinha',
      description: 'Mobilidade total para turnos intensos com sarja leve anti-encolhimento, cós ergonômico e acabamento de alta durabilidade.',
      imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80',
      icon: Flame,
    },
  ];

  const differentials = [
    {
      title: 'Modelagem Masculina & Feminina',
      desc: 'Cortes exclusivos anatômicos respeitando a ergonomia e biotipos da brigada, garantindo elegância sem restringir os movimentos.',
      icon: Users2,
    },
    {
      title: 'Conforto Térmico na Cozinha',
      desc: 'Tecidos de alta tecnologia têxtil: sarjas nobres, algodão respirável, telas Aero-Dry e acabamento Easy Care de fácil passadoria.',
      icon: Flame,
    },
    {
      title: 'Bordado Próprio de Alta Precisão',
      desc: 'Bordado computadorizado de alta definição com a logo do seu restaurante, nome do chef e detalhes exclusivos no bolso ou gola.',
      icon: Award,
    },
    {
      title: 'Especialistas em Alta Gastronomia',
      desc: 'Foco total nas exigências técnicas de restaurantes, hotéis, bistrôs, cafeterias e confeitarias — resistência a calor e lavagens frequentes.',
      icon: UtensilsCrossed,
    },
    {
      title: 'Atendimento Consultivo Personalizado',
      desc: 'Apoio no dimensionamento da grade de tamanhos da equipe (do PP ao XG), envio de catálogo exclusivo e reposição contínua.',
      icon: ShieldCheck,
    },
    {
      title: 'Pontualidade de Entrega Garantida',
      desc: 'Processo fabril estruturado com emissão de notas de serviço e recibos digitais, acompanhamento de produção e entrega segura.',
      icon: Zap,
    },
  ];

  return (
    <div className="space-y-20 sm:space-y-28 overflow-hidden">
      {/* HERO SECTION COM VÍDEO DE FUNDO E OVERLAY ELEGANTE EM VINHO #A33239 */}
      <section className="relative min-h-[600px] sm:min-h-[680px] lg:min-h-[720px] flex items-center overflow-hidden bg-[#0D0A0B]">
        {/* Vídeo Background Full-Bleed de Alta Gastronomia */}
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1600&q=80"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        >
          <source src="https://assets.mixkit.co/videos/39535/39535-720.mp4" type="video/mp4" />
          <source src="https://assets.mixkit.co/videos/15875/15875-720.mp4" type="video/mp4" />
        </video>

        {/* Overlay Editorial Sofisticado (Profundidade Escura + Nuance Vinho #A33239) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(11, 15, 25, 0.92) 0%, rgba(42, 12, 16, 0.80) 48%, rgba(11, 15, 25, 0.62) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/85 via-transparent to-black/35" />

        {/* Brilho sutil vinho nas bordas */}
        <div className="absolute -left-24 top-1/3 w-96 h-96 bg-[#A33239]/25 rounded-full blur-3xl pointer-events-none" />

        {/* Conteúdo Elegante sobre o Vídeo */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
          <div className="max-w-3xl space-y-6 sm:space-y-8 text-center lg:text-left">
            {/* Badge Superior */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#A33239]/90 border border-white/20 text-white text-xs font-extrabold tracking-widest uppercase shadow-lg backdrop-blur-xs">
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>ALTA GASTRONOMIA & HOTELARIA • CONFECÇÃO EXCLUSIVA</span>
            </div>

            {/* Headline Principal — Destaque em MAIÚSCULAS com Vinho #A33239 */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.14] drop-shadow-sm">
              Uniformes gastronômicos que{' '}
              <span className="inline-block uppercase bg-[#A33239] text-white px-3.5 sm:px-4 py-1 rounded-xl shadow-xl shadow-[#A33239]/40 tracking-wide mt-1 sm:mt-2">
                VESTEM A IDENTIDADE
              </span>{' '}
              da sua cozinha e salão.
            </h1>

            {/* Subheadline Refinada */}
            <p className="text-base sm:text-lg text-slate-200/95 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Dólmãs, aventais artesanais e camisaria de salão desenvolvidos com conforto térmico, caimento impecável e bordado personalizado para restaurantes, chefs, bares e hotelaria.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                onClick={() => onNavigate('/catalogo')}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#A33239] hover:bg-[#89272D] text-white font-extrabold text-sm sm:text-base shadow-xl shadow-[#A33239]/35 transition transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>CONHEÇA NOSSO CATÁLOGO</span>
                <ArrowRight className="w-5 h-5 text-white" />
              </button>

              <button
                onClick={() => onOpenQuoteModal()}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md font-extrabold text-sm sm:text-base shadow-lg transition transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>SOLICITE UM ORÇAMENTO</span>
              </button>
            </div>

            {/* Indicadores de Confiança */}
            <div className="pt-6 grid grid-cols-3 gap-4 sm:gap-8 border-t border-white/15 max-w-xl mx-auto lg:mx-0 text-left">
              <div>
                <div className="text-xl sm:text-2xl font-black text-white">+12.000</div>
                <div className="text-[11px] sm:text-xs text-slate-300 font-medium">Peças Entregues</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-white">Gastronomia</div>
                <div className="text-[11px] sm:text-xs text-slate-300 font-medium">Cozinha, Salão & Bar</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-[#F1A8AE]">100%</div>
                <div className="text-[11px] sm:text-xs text-slate-300 font-medium">Bordados Próprios</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APRESENTAÇÃO INSTITUCIONAL */}
      <section id="empresa" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-14 border border-slate-200/80 shadow-card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#A33239]/5 rounded-full blur-3xl -z-10" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="text-[#A33239] text-xs font-extrabold uppercase tracking-wider flex items-center gap-2">
                <UtensilsCrossed className="w-4 h-4" />
                Identidade & Posicionamento em Gastronomia
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0B192C] tracking-tight">
                Sua cozinha e seu salão merecem uma equipe impecável.
              </h2>
              <div className="space-y-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  A <strong>Louzada Uniformes</strong> inicia sua coleção com dedicação exclusiva à <strong>Gastronomia & Hotelaria</strong>, desenvolvendo peças masculinas e femininas que unem apresentação refinada, conforto térmico e altíssima durabilidade.
                </p>
                <p>
                  Cada detalhe — da escolha da sarja respirável ao acabamento dos aventais e bordados — é pensado para o ritmo intenso das cozinhas profissionais e para a elegância exigida no atendimento ao cliente no salão.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-3 text-xs font-semibold text-slate-700">
                <span className="flex items-center gap-1.5 bg-[#FDF2F3] px-3 py-1.5 rounded-lg border border-[#F8D0D3] text-[#722227]">
                  <CheckCircle2 className="w-4 h-4 text-[#A33239]" />
                  Grade de tamanhos do PP ao XG
                </span>
                <span className="flex items-center gap-1.5 bg-[#FDF2F3] px-3 py-1.5 rounded-lg border border-[#F8D0D3] text-[#722227]">
                  <CheckCircle2 className="w-4 h-4 text-[#A33239]" />
                  Modelagens masculinas e femininas dedicadas
                </span>
                <span className="flex items-center gap-1.5 bg-[#FDF2F3] px-3 py-1.5 rounded-lg border border-[#F8D0D3] text-[#722227]">
                  <CheckCircle2 className="w-4 h-4 text-[#A33239]" />
                  Bordado de alta precisão
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
              <div className="text-xs font-bold text-[#A33239] uppercase tracking-wider">
                Nosso Compromisso
              </div>
              <blockquote className="text-sm font-medium text-slate-800 italic leading-snug border-l-4 border-[#A33239] pl-3">
                “Vista sua brigada com profissionalismo. Valorize a experiência gastronômica da sua marca em cada detalhe.”
              </blockquote>
              <div className="text-xs text-slate-500">
                — Direção Louzada Uniformes
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onOpenQuoteModal()}
                  className="w-full py-3 rounded-xl bg-[#A33239] hover:bg-[#89272D] text-white font-bold text-xs transition shadow-sm"
                >
                  Solicitar Consulta com Especialista
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO EXCLUSIVA: LINHAS DE GASTRONOMIA (SUBSTITUI OS 4 SETORES ANTIGOS) */}
      <section id="segmentos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-[#A33239] text-xs font-extrabold uppercase tracking-wider">
            Especialização em Gastronomia & Hotelaria
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-[#0B192C] tracking-tight">
            Soluções sob medida da cozinha ao salão
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Atuamos hoje com foco total no universo gastronômico para entregar excelência máxima em cada peça — expandindo futuramente para novos segmentos.
          </p>
        </div>

        {/* 4 Pilares da Gastronomia */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {gastronomyLines.map((line) => {
            const LineIcon = line.icon;
            return (
              <div
                key={line.id}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-card hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                    <img
                      src={line.imageUrl}
                      alt={line.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 text-white flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#A33239] text-white flex items-center justify-center shrink-0 shadow">
                        <LineIcon className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-[11px] uppercase tracking-wider drop-shadow-xs">
                        {line.badge}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <h3 className="font-black text-slate-900 text-lg leading-tight group-hover:text-[#A33239] transition">
                      {line.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {line.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => onNavigate(`/catalogo?categoria=${line.id}`)}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-[#A33239] text-slate-800 hover:text-white font-bold text-xs flex items-center justify-center gap-1.5 transition group/btn"
                  >
                    <span>CONHECER MODELOS</span>
                    <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SEÇÃO DE DIFERENCIAIS */}
      <section id="diferenciais" className="bg-[#0B192C] text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute -right-24 -top-24 w-96 h-96 bg-[#A33239]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[#F1A8AE] text-xs font-bold uppercase tracking-wider">
              Diferenciais Louzada
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Por que chefs e restaurantes escolhem nossos uniformes?
            </h2>
            <p className="text-sm text-slate-300">
              Unimos rigor técnico na escolha dos tecidos a uma experiência de compra ágil, consultiva e com garantia de reposição contínua.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentials.map((diff, index) => {
              const IconComp = diff.icon;
              return (
                <div
                  key={index}
                  className="bg-slate-800/60 backdrop-blur-xs p-6 rounded-2xl border border-slate-700/60 hover:border-[#A33239] transition group space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#A33239]/20 text-[#F1A8AE] flex items-center justify-center group-hover:bg-[#A33239] group-hover:text-white transition">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#F8D0D3] transition">
                    {diff.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {diff.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* VITRINE DE PRODUTOS DE GASTRONOMIA EM DESTAQUE */}
      <section id="vitrine" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
          <div>
            <span className="text-[#A33239] text-xs font-extrabold uppercase tracking-wider">
              Coleção Gastronomia
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#0B192C] tracking-tight">
              Modelos Mais Solicitados
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Peças de alta rotatividade com acabamento superior e disponibilidade de bordado personalizado.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/catalogo')}
            className="flex items-center gap-2 text-xs font-bold text-[#A33239] hover:text-white bg-[#FDF2F3] hover:bg-[#A33239] px-4 py-2.5 rounded-xl border border-[#F1A8AE] transition"
          >
            <span>Ver Todo o Catálogo de Gastronomia ({featuredProducts.length} itens)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((prod) => (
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
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded-full capitalize shadow-xs">
                    {prod.gender}
                  </div>
                </div>

                <div className="p-5 space-y-2">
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

                  <div className="pt-1 flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] text-slate-400 font-medium">Cores:</span>
                    {prod.colors.slice(0, 3).map((col, idx) => (
                      <span key={idx} className="text-[10px] px-1.5 py-0.5 bg-slate-100 rounded text-slate-600">
                        {col}
                      </span>
                    ))}
                    {prod.colors.length > 3 && (
                      <span className="text-[10px] text-slate-400">+{prod.colors.length - 3}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-100 mt-2">
                <div className="flex items-center justify-between mb-3 pt-3">
                  {prod.showPricePublic && prod.referencePrice > 0 ? (
                    <div>
                      <span className="text-[10px] text-slate-400 block font-semibold">A partir de</span>
                      <span className="text-base font-black text-[#0B192C]">
                        {formatCurrency(prod.referencePrice)}
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs font-bold text-slate-700">Sob Consulta</span>
                  )}
                  <span className="text-[10px] text-slate-400">Mín. {prod.minOrderQuantity || 5} peças</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onOpenProductDetail(prod)}
                    className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition"
                  >
                    Detalhes
                  </button>

                  <button
                    onClick={() => onOpenQuoteModal(prod)}
                    className="w-full py-2 rounded-xl bg-[#A33239] hover:bg-[#89272D] text-white font-bold text-xs transition shadow-2xs"
                  >
                    Orçar Peça
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SOCIAL PROOF / DEPOIMENTOS 100% GASTRONOMIA */}
      <section id="depoimentos" className="bg-slate-100/70 py-14 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-1">
            <div className="flex justify-center gap-1 text-[#A33239] mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#A33239]" />
              ))}
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Aprovado por restaurantes, bistrôs e chefs exigentes
            </h3>
            <p className="text-xs text-slate-500">
              Confira a opinião de quem padronizou sua cozinha e salão com a Louzada Uniformes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
              <p className="text-xs text-slate-600 italic leading-relaxed">
                “Renovamos as dólmãs dos chefs e os aventais dos atendentes do restaurante. O tecido aguenta a rotina pesada da cozinha sem desbotar e o bordado da nossa logo ficou com acabamento de alta costura.”
              </p>
              <div className="border-t border-slate-100 pt-3">
                <div className="font-bold text-xs text-slate-900">Chef Marcelo Guimarães</div>
                <div className="text-[11px] text-slate-500">Restaurante Sabor & Arte — Moema, SP</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
              <p className="text-xs text-slate-600 italic leading-relaxed">
                “Os aventais bistrô com alça em couro e as camisas pretas de salão transformaram o visual do nosso atendimento. Nossos clientes sempre elogiam a apresentação impecável da equipe.”
              </p>
              <div className="border-t border-slate-100 pt-3">
                <div className="font-bold text-xs text-slate-900">Fernanda Vasconcelos</div>
                <div className="text-[11px] text-slate-500">Bistrô & Cafeteria Casa Brava — Niterói, RJ</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
              <p className="text-xs text-slate-600 italic leading-relaxed">
                “Padronizamos toda a cozinha e o salão do hotel com a Louzada. Pontualidade impecável na entrega, tecidos fresquinhos para o calor do fogão e facilidade total na reposição de peças.”
              </p>
              <div className="border-t border-slate-100 pt-3">
                <div className="font-bold text-xs text-slate-900">Ricardo Mendes</div>
                <div className="text-[11px] text-slate-500">Hotel & Restaurante Vista Mar — Rio de Janeiro, RJ</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA COMERCIAL */}
      <section id="contato" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-gradient-to-br from-[#0B192C] via-[#3A1116] to-[#0B192C] rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden shadow-2xl border border-[#A33239]/40">
          <div className="relative z-10 max-w-2xl space-y-6">
            <span className="text-[#F1A8AE] text-xs font-bold uppercase tracking-wider flex items-center gap-2">
              <PhoneCall className="w-4 h-4" />
              Proposta Comercial Sem Compromisso
            </span>

            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              Vamos vestir sua cozinha e salão com a identidade da sua marca?
            </h2>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Entre em contato com nossa equipe comercial e receba uma proposta personalizada com modelos de dólmãs, aventais e camisas de salão, tabela de medidas e bordado sob medida.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                onClick={handleWhatsAppDirect}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-xl shadow-emerald-600/25 transition transform hover:scale-105"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>SOLICITAR ORÇAMENTO PELO WHATSAPP</span>
              </button>

              <button
                onClick={() => onOpenQuoteModal()}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#A33239] hover:bg-[#89272D] text-white font-extrabold text-sm shadow-md border border-white/15 transition"
              >
                <span>Preencher Formulário Online</span>
              </button>
            </div>
          </div>

          <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 pointer-events-none hidden lg:flex items-center justify-center">
            <span className="text-[140px] font-black font-serif text-white">L</span>
          </div>
        </div>
      </section>
    </div>
  );
};
