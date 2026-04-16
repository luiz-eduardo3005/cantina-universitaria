# 🍽️ Cantina Universitária

Sistema de pedidos online para cantina universitária. Permite que alunos visualizem o cardápio, montem seus pedidos e acompanhem o status de preparo — tudo pelo navegador.

Projeto desenvolvido como portfólio front-end, demonstrando domínio de **React**, **TypeScript**, **CSS** puro, **responsividade**, e **consumo de API simulada**.

---

## 📸 Funcionalidades

- **Cardápio** com filtro por categoria e busca por nome
- **Carrinho** com controle de quantidade e resumo de itens
- **Checkout** simplificado com nome e observações
- **Acompanhamento** de pedidos com status visual
- **Autenticação simulada** com dois perfis (cliente e admin)
- **Painel administrativo** para gerenciar produtos e pedidos
- **Layout responsivo** — funciona em desktop e mobile
- **Feedback visual** com toasts, loading e estados vazios

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| React 18 | Componentização e hooks |
| TypeScript | Tipagem estática |
| React Router v6 | Navegação SPA |
| CSS3 | Estilização sem framework |
| Vite | Build tool e dev server |
| react-icons | Ícones Feather |
| localStorage | Persistência de dados simulada |

---

## 📁 Estrutura do Projeto

```
src/
├── components/        # Componentes reutilizáveis
│   ├── CartDrawer/
│   ├── CategoryFilter/
│   ├── EmptyState/
│   ├── Footer/
│   ├── Header/
│   ├── Loading/
│   ├── OrderStatusBadge/
│   ├── ProductCard/
│   ├── ProtectedRoute.tsx
│   └── SearchBar/
├── contexts/          # Gerenciamento de estado (Auth, Cart, Toast)
├── data/              # Dados mock (produtos)
├── hooks/             # Hooks customizados
├── pages/             # Páginas da aplicação
│   ├── Admin/
│   ├── Checkout/
│   ├── Home/
│   ├── Login/
│   ├── Menu/
│   ├── NotFound/
│   └── Orders/
├── services/          # Camada de API simulada
├── types/             # Tipos TypeScript
├── utils/             # Funções auxiliares
├── App.tsx
├── App.css
├── index.css          # Design tokens e estilos globais
└── main.tsx
```

---

## 🚀 Como Rodar

**Pré-requisitos:** Node.js 18+ e npm

```bash
# 1. Clone o repositório
git clone https://github.com/luiz-eduardo3005/cantina-universitaria.git
cd cantina-universitaria

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação vai abrir em `http://localhost:3000`.

---

## 🔑 Contas de Teste

| Perfil | Email | Senha |
|---|---|---|
| Cliente | maria@email.com | 123456 |
| Administrador | admin@cantina.com | admin123 |

---

## 📋 Decisões Técnicas

- **Sem backend real** — toda a persistência é feita via `localStorage` com delays simulados para reproduzir comportamento de API
- **CSS sem framework** — cada componente tem seu próprio arquivo CSS, com variáveis globais no `index.css`
- **Context API** para estado global — carrinho, autenticação e notificações
- **Tipagem forte** — todos os dados, props e estados são tipados com interfaces
- **Componentização** organizada por feature (pasta por componente/página)

---

## 💡 Melhorias Futuras

- [ ] Integração com backend real (Node.js + Express)
- [ ] Banco de dados (PostgreSQL ou MongoDB)
- [ ] Autenticação JWT de verdade
- [ ] Upload de imagens para produtos
- [ ] Notificações em tempo real (WebSocket)
- [ ] Testes unitários (Vitest + Testing Library)
- [ ] Deploy (Vercel ou Netlify)
- [ ] PWA — funcionar offline no celular
- [ ] Histórico de pedidos por usuário logado
- [ ] Pagamento integrado (PIX, cartão)

---

## 📄 Licença

Este projeto é de uso livre para fins de estudo e portfólio.
