# 👔 Memória Persistente do Projeto Louzada Uniformes

Este documento guarda o contexto permanente, arquitetura, módulos e personalizações do projeto **Louzada Uniformes e Roupas Profissionais**.

---

## 1. Repositório & Localização
* **GitHub:** `https://github.com/legabbera/louzada-uniformes`
* **Pasta Local:** `d:\nov alle\louzada-uniformes`
* **Inicializador Windows:** `iniciar-louzada.bat` (sobe em `http://localhost:5173`, com acesso pelo Dashboard em `/#/admin`).
* **Acesso no site:** Botão **`Área Restrita / CRM`** no canto superior direito da barra superior.

---

## 2. Stack Tecnológica & Identidade Visual
* **Framework:** React 19 + TypeScript + Vite 8 + Tailwind CSS 3
* **Cor Principal da Marca:** **Vinho `#A33239`** (substituindo integralmente o antigo amarelo/âmbar em toda a aplicação, com contraste branco `#FFFFFF` e suporte em azul-marinho profundo `#0B192C`).
* **Foco Inicial de Mercado:** Atuação exclusiva no segmento de **Gastronomia & Hotelaria** (Dólmãs & Jalecos de Chef, Aventais Profissionais, Camisas & Polos de Salão e Calças Conforto Cozinha), com arquitetura pronta para ativar outros segmentos gradualmente no futuro.
* **Hero Editorial:** Vídeo de alta gastronomia em tela cheia com overlay elegante escuro/vinho e destaque do título em **LETRAS MAIÚSCULAS** (`VESTEM A IDENTIDADE`) na cor `#A33239`.
* **Ícones & Gráficos:** `lucide-react` e `recharts`
* **Geração de PDF & Impressão:** `jspdf` + `html2canvas` + `@media print` (`@page` dinâmico para A4 e A5)
* **Persistência:** `localStorage` via `src/services/store.ts` (pronto para futura migração a banco/Supabase)

---

## 3. Módulo de Nota de Serviço & Orçamento (Mobile-First)
Desenvolvido sob medida a partir do modelo físico de nota/orçamento da Louzada Uniformes:

* **Localização Principal:**
  * Bloco em destaque diretamente no **Dashboard** (`src/pages/admin/DashboardPage.tsx`) com botão *"Nova Nota de Serviço"* e cards das notas recentes com atalhos de 1 toque para **WhatsApp** e **PDF A4 / A5**.
  * Rota dedicada `/#/admin/notas-servico` e item **Notas de Serviço (A4/A5)** no menu lateral (`src/layouts/AdminLayout.tsx`).
* **Características Obrigatórias:**
  * **Mobile-First:** Pensada para ser preenchida, visualizada e enviada diretamente pelo celular.
  * **Logo em Formato Quadrado (1:1):** Espaço quadrado reservado no canto superior esquerdo da nota (`aspect-square`), com upload direto de imagem. *(Pendente receber a logo definitiva e dados finais da empresa do usuário para gravar como padrão).*
  * **Dados da Empresa Editáveis:** Atividade (*Confecção de Uniformes, Roupas e Acessórios*), telefones, site, e-mails, CNPJ e endereço configuráveis na aba *"3. Logo & Empresa"* do modal.
  * **Cabeçalho e Grid do Cliente:** Número da nota (`ORÇ Nº ...`), Data da nota, Cliente, CNPJ/CPF, Inscrição Estadual, Endereço, Bairro, Cidade/UF, CEP, Telefone e Forma de Pagamento.
  * **Tabela de Produtos/Serviços:** Colunas `ITEM`, `PRODUTOS` (com gênero Masculina/Feminina e tamanhos), `PREÇO UNIT.` e `TOTAL R$`, espaço para observações especiais (ex: *bordado bolso / mais bordado 7,00 cada*), totalizador geral e campo de assinaturas (**VENDEDOR** e **COMPRAS**).
  * **Envio por WhatsApp:** Formatação completa em texto com itens, valores, observações e total, abrindo o WhatsApp do cliente ou o seletor de contatos no celular.
  * **Impressão e PDF em A4 e A5:** Alternador rápido entre **A4 (210×297mm)** e **A5 (148×210mm)**, com download em PDF e impressão nativa limpa (sem sidebar/menus).

---

## 4. Principais Arquivos do Módulo de Nota de Serviço
* `src/types/index.ts` — Interfaces `ServiceNote`, `ServiceNoteItem` e `ServiceNoteCompanyInfo`.
* `src/data/mockData.ts` — `INITIAL_SERVICE_NOTES` (inclui exemplo *Gardem proposta — R$ 511,30*).
* `src/services/store.ts` — Persistência (`louzada_service_notes_v1`) e CRUD das notas.
* `src/components/serviceNotes/ServiceNoteDocument.tsx` — Folha oficial imprimível A4/A5.
* `src/components/modals/ServiceNoteModal.tsx` — Modal mobile-first em 3 abas (*Cliente & Dados*, *Itens*, *Logo & Empresa*).
* `src/pages/admin/ServiceNotesPage.tsx` — Gestão, busca, duplicação, PDF A4/A5, impressão e envio WhatsApp.
* `src/pages/admin/DashboardPage.tsx` — Card principal e notas recentes no Dashboard.
* `src/index.css` — Estilos `@media print` para saída limpa em A4/A5.
