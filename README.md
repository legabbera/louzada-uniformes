# Louzada Uniformes e Roupas Profissionais

Aplicação web completa, responsiva e de alta performance desenvolvida para a **Louzada Uniformes e Roupas Profissionais**.

A plataforma integra **Website Institucional**, **Catálogo Digital de Produtos**, **Catálogos Personalizados para Clientes**, **Painel Administrativo com Dashboard e CRM**, **Controle de Vendas** e **Emissão de Recibos Digitais em PDF nos formatos A4 e A5**.

---

## 🚀 Principais Módulos da Aplicação

### 1. Website Institucional & Landing Page
- **Hero Section**: Composição visual de alto impacto para os 4 setores de vestuário profissional.
- **Apresentação Institucional**: Posicionamento da marca, tecidos tecnológicos, ergonomia e modelagens masculina e feminina dedicadas.
- **Os 4 Grandes Segmentos**:
  1. *Gastronomia, Hotelaria & Alimentação*
  2. *Saúde, Estética & Bem-Estar*
  3. *Corporativo, Administrativo & Varejo*
  4. *Indústria, Logística & Operacional*
- **Vitrine Dinâmica**: Produtos em destaque com filtros rápidos e solicitação de orçamento com 1 clique no WhatsApp.
- **Diferenciais Técnicos & Casos de Sucesso**: Avaliações de clientes reais atendidos.
- **WhatsApp Flutuante**: Canal de contato ágil integrado em todas as telas.

### 2. Catálogo Digital Interativo
- Filtros simultâneos por **Setor**, **Categoria**, **Gênero** (Masculino, Feminino e Unissex) e busca textual.
- Modal de detalhes completos com galeria de imagens, especificações de tecidos, modelagem, grade de tamanhos (PP ao XG), cores de linha e opções de bordado/silk.
- **Lista de Cotação Dinâmica**: Seleção de múltiplas peças para envio consolidado via WhatsApp para o consultor.

### 3. Catálogos Personalizados para Clientes (Exclusivo B2B)
- Criação de apresentações sob medida para empresas clientes (Ex: *Restaurante Sabor & Arte*).
- Mensagem de apresentação personalizada do consultor de vendas.
- Exibição de modelos selecionados, condições comerciais e percentual de desconto.
- Rota dedicada de compartilhamento: `/#/catalogo-cliente/:id`.
- Impressão e exportação direta em PDF.

### 4. Dashboard Executivo & Gráficos
- Indicadores comerciais calculados a partir dos registros:
  - Faturamento Total Contratado
  - Total Efetivamente Recebido em Caixa
  - Saldo Pendente a Receber
  - Oportunidades Abertas em Negociação
  - Ticket Médio e Base Ativa de Empresas
- Gráficos interativos com **Recharts**:
  - Evolução do Faturamento Mensal (Área)
  - Distribuição de Vendas por Segmento (Pizza)
  - Pipeline de Negociações por Etapa (Barras)
- Ranking dos modelos mais solicitados e últimas movimentações de caixa.

### 5. CRM Comercial no Formato Kanban
- Funil de vendas estruturado em 9 etapas:
  1. *Novo Contato*
  2. *1º Atendimento*
  3. *Levantamento de Necessidades*
  4. *Orçamento em Elaboração*
  5. *Orçamento Enviado*
  6. *Aguardando Retorno*
  7. *Negociação Ativa*
  8. *Venda Fechada 🏆*
  9. *Venda Perdida*
- Movimentação ágil dos cards entre etapas.
- Botão **"Converter em Venda"**: Transforma a negociação em pedido faturado automaticamente.
- Tabela analítica complementar de negociações para busca rápida.

### 6. Controle de Vendas & Pagamentos
- Gestão de pedidos com faturamento, descontos, prazos e condições negociadas.
- Registro de baixas e entradas de pagamento parciais ou totais.
- Geração instantânea de recibo digital a partir da baixa de pagamento.

### 7. Módulo de Recibos Digitais (A4 e A5)
- Documento oficial de quitação comercial com numeração sequencial única.
- Conversor automático de valores em reais para **extenso** em Português do Brasil.
- Alternador de formato em tempo real:
  - **Formato A4** (210 x 297 mm)
  - **Formato A5** (148 x 210 mm)
- Ações completas:
  - 👁️ Visualizar no navegador
  - 📥 Baixar PDF profissional (gerado via `jspdf` e `html2canvas`)
  - 🖨️ Imprimir com folha exata e estilos de impressão `@page`
  - 💬 Disparar confirmação e recibo no WhatsApp do cliente

### 8. Autenticação com Acesso Rápido de Demonstração
- Tela de login elegante com botões de 1 clique:
  - 👑 **Administrador Master**: `admin@louzadauniformes.com.br` / `admin123`
  - 💼 **Consultor de Vendas**: `vendas@louzadauniformes.com.br` / `vendas123`

---

## 🛠️ Tecnologias Utilizadas

- **Framework**: [React 19](https://react.dev/) com [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Dev Server**: [Vite 8](https://vitejs.dev/)
- **Estilização**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Ícones**: [Lucide React](https://lucide.dev/)
- **Gráficos**: [Recharts](https://recharts.org/)
- **Geração de PDF**: [jsPDF](https://github.com/parallax/jsPDF) e [html2canvas](https://html2canvas.hertzen.com/)
- **Armazenamento**: Camada Store desacoplada com persistência em `localStorage` (pronta para conexão com Supabase)

---

## 💻 Como Instalar e Rodar Localmente

1. **Clone o repositório:**
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd "louzada uniformes"
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Acesse no navegador:**
   - Website público: `http://localhost:5173/#/`
   - Painel Administrativo / CRM: `http://localhost:5173/#/admin`
   - Acesso Demo: Botões na tela `http://localhost:5173/#/login`

5. **Para compilar para produção:**
   ```bash
   npm run build
   ```

---

## ☁️ Deploy na Vercel

O projeto possui configuração nativa no arquivo `vercel.json`:
```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```
Basta conectar o repositório do GitHub na [Vercel](https://vercel.com) que o deploy será executado automaticamente.

---

© Louzada Uniformes e Roupas Profissionais. Todos os direitos reservados.
