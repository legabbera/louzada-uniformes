import React from 'react';
import { 
  ArrowRight, ShieldCheck, Sparkles, CheckCircle2, 
  Layers, Users2, Award, Zap, Building2, PhoneCall,
  UtensilsCrossed, HeartPulse, HardHat, ChevronRight, MessageCircle, Star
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
  const sectors = store.getSectors();
  const featuredProducts = store.getProducts().filter(p => p.isFeatured && p.isActive).slice(0, 6);
  const company = store.getCompanySettings();

  const handleWhatsAppDirect = () => {
    const msg = 'Olá! Acessei o site da Louzada Uniformes e gostaria de solicitar uma proposta comercial para minha empresa.';
    window.open(buildWhatsAppLink(company.whatsapp, msg), '_blank');
  };

  const differentials = [
    {
      title: 'Modelagem Masculina & Feminina',
      desc: 'Cortes exclusivos anatômicos respeitando a ergonomia e biotipos, garantindo elegância sem restringir o movimento.',
      icon: Users2,
    },
    {
      title: 'Conforto Térmico & Durabilidade',
      desc: 'Tecidos de alta tecnologia têxtil: sarjas nobres, algodão respirável, microfibras com elastano e tratamentos fáceis de passar.',
      icon: Sparkles,
    },
    {
      title: 'Personalização de Marca Impecável',
      desc: 'Bordado computadorizado de alta definição, silk-screen com tinta nobre e transfer digital DTF para reproduzir fielmente sua marca.',
      icon: Award,
    },
    {
      title: 'Soluções para os 4 Grandes Setores',
      desc: 'Especialização técnica profunda em gastronomia, saúde, corporativo e operacional com padrões adequados a cada rotina.',
      icon: Layers,
    },
    {
      title: 'Atendimento Consultivo B2B',
      desc: 'Apoio no dimensionamento de grades de tamanhos, envio de catálogo exclusivo para a sua diretoria e facilidade de reposição.',
      icon: ShieldCheck,
    },
    {
      title: 'Pontualidade de Entrega Garantida',
      desc: 'Processo fabril estruturado com emissão de recibos digitais, acompanhamento de produção e despacho seguro para todo o país.',
      icon: Zap,
    },
  ];

  return (
    <div className="space-y-20 sm:space-y-28 overflow-hidden">
      {/* 4.2 HERO SECTION */}
      <section className="relative pt-8 sm:pt-16 pb-16 sm:pb-24 bg-gradient-to-b from-slate-100/70 via-white to-slate-50 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Headlines & CTAs */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-900 text-xs font-bold tracking-wide">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>CONFECÇÃO ESPECIALIZADA & VESTUÁRIO CORPORATIVO</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#0B192C] tracking-tight leading-[1.12]">
                Uniformes profissionais que{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 underline decoration-amber-400/40 decoration-wavy">
                  vestem a identidade
                </span>{' '}
                da sua empresa.
              </h1>

              {/* Subheadline */}
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Soluções em vestuário profissional com conforto, qualidade, funcionalidade e personalização exclusiva para sua equipe se destacar em qualquer segmento.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                <button
                  onClick={() => onNavigate('/catalogo')}
                  className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#0B192C] hover:bg-slate-800 text-amber-400 font-extrabold text-sm sm:text-base shadow-xl shadow-slate-900/15 hover:shadow-2xl transition transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>CONHEÇA NOSSO CATÁLOGO</span>
                  <ArrowRight className="w-5 h-5 text-amber-400" />
                </button>

                <button
                  onClick={() => onOpenQuoteModal()}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg shadow-amber-500/25 transition transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>SOLICITE UM ORÇAMENTO</span>
                </button>
              </div>

              {/* Micro Trust Indicators */}
              <div className="pt-4 grid grid-cols-3 gap-4 border-t border-slate-200/80 max-w-lg mx-auto lg:mx-0 text-left">
                <div>
                  <div className="text-lg sm:text-2xl font-black text-[#0B192C]">+12.000</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 font-medium">Peças Entregues</div>
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-black text-[#0B192C]">4 Setores</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 font-medium">Especializados</div>
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-black text-amber-600">100%</div>
                  <div className="text-[11px] sm:text-xs text-slate-500 font-medium">Bordados Próprios</div>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Decorative background glow */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-amber-500/20 via-blue-500/10 to-transparent rounded-3xl blur-2xl -z-10" />

                {/* Primary Photo Grid Collage */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="space-y-3.5">
                    <div className="relative rounded-2xl overflow-hidden shadow-lg border border-white">
                      <img
                        src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80"
                        alt="Chef com dólmã profissional"
                        className="w-full h-48 sm:h-56 object-cover hover:scale-105 transition duration-500"
                      />
                      <span className="absolute bottom-2 left-2 bg-[#0B192C]/90 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded backdrop-blur-xs">
                        Gastronomia
                      </span>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden shadow-lg border border-white">
                      <img
                        src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80"
                        alt="Scrub e jaleco para área da saúde"
                        className="w-full h-40 sm:h-44 object-cover hover:scale-105 transition duration-500"
                      />
                      <span className="absolute bottom-2 left-2 bg-[#0B192C]/90 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded backdrop-blur-xs">
                        Saúde & Estética
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3.5 pt-6">
                    <div className="relative rounded-2xl overflow-hidden shadow-lg border border-white">
                      <img
                        src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80"
                        alt="Camisa social executiva e polo corporativa"
                        className="w-full h-40 sm:h-44 object-cover hover:scale-105 transition duration-500"
                      />
                      <span className="absolute bottom-2 left-2 bg-[#0B192C]/90 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded backdrop-blur-xs">
                        Corporativo
                      </span>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden shadow-lg border border-white">
                      <img
                        src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80"
                        alt="Uniformes operacionais e logística"
                        className="w-full h-48 sm:h-56 object-cover hover:scale-105 transition duration-500"
                      />
                      <span className="absolute bottom-2 left-2 bg-[#0B192C]/90 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded backdrop-blur-xs">
                        Operacional
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating pill badge */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-xl border border-slate-200/90 py-2.5 px-5 flex items-center gap-3 shrink-0 whitespace-nowrap">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Padrão Premium de Confecção</div>
                    <div className="text-[10px] text-slate-500">Resistência a lavagens industriais</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.3 APRESENTAÇÃO INSTITUCIONAL */}
      <section id="empresa" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-14 border border-slate-200/80 shadow-card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl -z-10" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="text-amber-600 text-xs font-extrabold uppercase tracking-wider flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                Identidade & Posicionamento
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0B192C] tracking-tight">
                Sua empresa merece uma equipe bem apresentada.
              </h2>
              <div className="space-y-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  A <strong>Louzada Uniformes</strong> desenvolve soluções em roupas profissionais masculinas e femininas, atendendo empresas que valorizam a apresentação, o conforto e a identidade de suas equipes.
                </p>
                <p>
                  Cada segmento possui necessidades específicas. Por isso, a escolha dos uniformes considera o ambiente de trabalho, a rotina dos profissionais, a respirabilidade dos tecidos e a imagem de solidez que a sua marca deseja transmitir diariamente para o mercado.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-slate-700">
                <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-600" />
                  Grade de tamanhos do PP ao XG
                </span>
                <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-600" />
                  Modelagens masculinas e femininas dedicadas
                </span>
                <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-amber-600" />
                  Bordado de alta precisão
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Nosso Compromisso
              </div>
              <blockquote className="text-sm font-medium text-slate-800 italic leading-snug border-l-3 border-amber-500 pl-3">
                “Vista sua equipe com profissionalismo. Valorize sua marca em cada detalhe.”
              </blockquote>
              <div className="text-xs text-slate-500">
                — Direção Louzada Uniformes
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onOpenQuoteModal()}
                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs transition shadow-sm"
                >
                  Solicitar Consulta com Especialista
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.4 SEÇÃO DE SEGMENTOS — 4 GRANDES SETORES */}
      <section id="segmentos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-amber-600 text-xs font-extrabold uppercase tracking-wider">
            Especialização Setorial
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-[#0B192C] tracking-tight">
            Soluções completas para quatro grandes setores
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Conheça as linhas projetadas especialmente para as exigências técnicas e visuais da sua área de atuação.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sectors.map((sector) => {
            const iconsMap: Record<string, any> = {
              UtensilsCrossed: UtensilsCrossed,
              HeartPulse: HeartPulse,
              Building2: Building2,
              HardHat: HardHat,
            };
            const SectorIcon = iconsMap[sector.iconName] || Layers;

            return (
              <div
                key={sector.id}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-card hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Photo with overlay */}
                  <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                    <img
                      src={sector.imageUrl}
                      alt={sector.name}
                      className="w-full h-full object-cover group-hover:scale-108 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 text-white flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
                        <SectorIcon className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-xs uppercase tracking-wider drop-shadow-xs">
                        Setor {sector.id === 'gastronomia' ? '01' : sector.id === 'saude' ? '02' : sector.id === 'corporativo' ? '03' : '04'}
                      </span>
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="p-5 space-y-2.5">
                    <h3 className="font-black text-slate-900 text-lg leading-tight group-hover:text-amber-600 transition">
                      {sector.name}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {sector.description}
                    </p>
                  </div>
                </div>

                {/* Button Action */}
                <div className="p-5 pt-0">
                  <button
                    onClick={() => onNavigate(`/catalogo?setor=${sector.id}`)}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-[#0B192C] text-slate-800 hover:text-amber-400 font-bold text-xs flex items-center justify-center gap-1.5 transition group/btn"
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

      {/* 4.5 SEÇÃO DE DIFERENCIAIS */}
      <section id="diferenciais" className="bg-[#0B192C] text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">
              Diferenciais Louzada
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Por que empresas escolhem nossos uniformes?
            </h2>
            <p className="text-sm text-slate-400">
              Unimos rigor técnico na escolha dos tecidos a uma experiência de compra ágil, consultiva e com garantia de reposição contínua.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentials.map((diff, index) => {
              const IconComp = diff.icon;
              return (
                <div
                  key={index}
                  className="bg-slate-800/60 backdrop-blur-xs p-6 rounded-2xl border border-slate-700/60 hover:border-amber-500/50 transition group space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-950 transition">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition">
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

      {/* 4.6 VITRINE DE PRODUTOS EM DESTAQUE */}
      <section id="vitrine" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
          <div>
            <span className="text-amber-600 text-xs font-extrabold uppercase tracking-wider">
              Destaques de Coleção
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#0B192C] tracking-tight">
              Modelos Mais Solicitados
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Peças de alta rotatividade com acabamento superior e disponibilidade de personalização.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/catalogo')}
            className="flex items-center gap-2 text-xs font-bold text-amber-600 hover:text-amber-700 bg-amber-50 hover:bg-amber-100 px-4 py-2.5 rounded-xl border border-amber-200 transition"
          >
            <span>Ver Todo o Catálogo Digital ({store.getProducts().length} itens)</span>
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
                {/* Image */}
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
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded-full capitalize shadow-xs">
                    {prod.gender}
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 space-y-2">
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

                  {/* Colors Preview */}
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

              {/* Price and Buttons */}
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
                    className="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs transition shadow-2xs"
                  >
                    Orçar Peça
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SOCIAL PROOF / CLIENTES ATENDIDOS */}
      <section className="bg-slate-100/70 py-14 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-1">
            <div className="flex justify-center gap-1 text-amber-500 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500" />
              ))}
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Aprovado por empresas e gestores em todo o Brasil
            </h3>
            <p className="text-xs text-slate-500">
              Confira a opinião de quem padronizou a equipe com a Louzada Uniformes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
              <p className="text-xs text-slate-600 italic leading-relaxed">
                “Renovamos as dólmãs dos chefs e os aventais dos atendentes do restaurante. O tecido aguenta a rotina pesada da cozinha sem desbotar e o bordado da nossa logo ficou com acabamento de alta costura.”
              </p>
              <div className="border-t border-slate-100 pt-3">
                <div className="font-bold text-xs text-slate-900">Marcelo Guimarães</div>
                <div className="text-[11px] text-slate-500">Restaurante Sabor & Arte — Moema, SP</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
              <p className="text-xs text-slate-600 italic leading-relaxed">
                “Os scrubs com elastano são os mais confortáveis que nossas médicas já usaram. Caimento impecável, não amassam no plantão e o atendimento comercial para tirar dúvidas de tamanhos foi excelente.”
              </p>
              <div className="border-t border-slate-100 pt-3">
                <div className="font-bold text-xs text-slate-900">Dra. Camila Siqueira</div>
                <div className="text-[11px] text-slate-500">Clínica Dermatológica DermaLife — Itaim Bibi, SP</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
              <p className="text-xs text-slate-600 italic leading-relaxed">
                “Contrato de 150 colaboradores atendido com pontualidade impecável. As calças cargo industriais e camisas com refletivo trouxeram segurança e padronização visual para os nossos motoristas.”
              </p>
              <div className="border-t border-slate-100 pt-3">
                <div className="font-bold text-xs text-slate-900">Rodrigo Albuquerque</div>
                <div className="text-[11px] text-slate-500">Albuquerque Logística Integrada — Campinas, SP</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.7 CTA COMERCIAL */}
      <section id="contato" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-gradient-to-br from-[#0B192C] via-[#1E3E62] to-[#0B192C] rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden shadow-2xl border border-slate-800">
          <div className="relative z-10 max-w-2xl space-y-6">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
              <PhoneCall className="w-4 h-4" />
              Proposta Comercial Sem Compromisso
            </span>

            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              Vamos vestir sua equipe com a identidade da sua empresa?
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Entre em contato com nossa equipe comercial e receba uma proposta personalizada com catálogo de amostras, tabela de medidas e condições especiais para faturamento PJ.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                onClick={handleWhatsAppDirect}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm shadow-xl shadow-emerald-500/25 transition transform hover:scale-105"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>SOLICITAR ORÇAMENTO PELO WHATSAPP</span>
              </button>

              <button
                onClick={() => onOpenQuoteModal()}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-sm shadow-md transition"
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
