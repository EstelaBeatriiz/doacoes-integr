<<<<<<< HEAD
🎨 Doações - Frontend

> Breve descrição sobre a interface da aplicação, funcionalidades principais para o usuário final e qual API/Backend ela consome.

---

## 🛠️ Tecnologias Utilizadas

* **Framework / Biblioteca:** React / Next.js / Vue.js / Angular
* **Linguagem:** TypeScript / JavaScript
* **Estilização:** Tailwind CSS / Styled Components / CSS Modules / Shadcn UI
* **Gerenciamento de Estado:** Zustand / Redux Toolkit / Context API / Pinia
* **Requisições HTTP & Cache:** Axios / TanStack Query (React Query) / Fetch API
* **Formulários e Validação:** React Hook Form + Zod / Yup
* **Testes:** Vitest / Jest / Cypress / Playwright
* **Build Tool:** Vite / Webpack / Turbopack

<<<<<<< HEAD
---

## 📋 Pré-requisitos
=======
EStrutura de pastas
>>>>>>> f3f6439 (inicio)

Antes de começar, certifique-se de ter instalado em sua máquina:
* [Git](https://git-scm.com/)
* [Node.js](https://nodejs.org/) (v20+)
* Gerenciador de pacotes (`npm`, `yarn` ou `pnpm`)
* API Backend em execução (localmente ou via URL de homologação)

---

## 🚀 Como Executar Localmente

### 1. Clonar o repositório
```bash
git clone [https://github.com/seu-usuario/nome-do-repositorio-frontend.git](https://github.com/seu-usuario/nome-do-repositorio-frontend.git)
cd nome-do-repositorio-frontend
2. Instalar as dependências
Bash
npm install
3. Configurar as variáveis de ambiente
Copie o arquivo de exemplo e preencha com as configurações do ambiente:

Bash
cp .env.example .env
Exemplo de conteúdo do .env:

Snippet de código
VITE_API_URL="http://localhost:3000/api"
VITE_APP_NAME="Nome da Aplicação"
(Nota: Para Next.js, utilize o prefixo NEXT_PUBLIC_ nas variáveis expostas ao navegador).

4. Iniciar o servidor de desenvolvimento
Bash
npm run dev
A aplicação estará acessível em: http://localhost:5173 (ou http://localhost:3000)

📦 Build e Preview de Produção
Para gerar os arquivos estáticos otimizados para deploy:

Bash
# Gerar build de produção
npm run build

# Visualizar o build localmente
npm run preview
🧪 Executar Testes e Linter
Bash
# Testes unitários e de componentes
npm run test

# Testes End-to-End (E2E)
npm run test:e2e

# Verificação de lint e formatação
npm run lint
✨ Principais Funcionalidades
[x] Autenticação de usuários (Login, Cadastro e Recuperação de Senha)

[x] Dashboard com métricas e gráficos interativos

[x] Gerenciamento completo (CRUD) de registros com filtros e paginação

[x] Tema claro e escuro (Dark Mode)

[x] Layout responsivo (Mobile First)

📂 Estrutura de Pastas
Plaintext
src/
├── assets/          # Imagens, ícones, fontes e arquivos estáticos
├── components/      # Componentes reutilizáveis de UI (botões, modais, inputs)
├── contexts/        # Provedores de contexto global (Auth, Theme)
├── hooks/           # Custom hooks reutilizáveis
├── layouts/         # Estruturas de layout base (Navbar, Sidebar, Footer)
├── pages/           # Páginas / Rotas da aplicação
├── services/        # Configuração do cliente HTTP (Axios) e chamadas à API
├── styles/          # Estilos globais e configurações de tema
├── types/           # Interfaces e tipagens TypeScript
├── utils/           # Funções utilitárias (formatação de datas, moedas, máscaras)
├── App.tsx          # Componente raiz e configuração de rotas
└── main.tsx         # Ponto de entrada da aplicação
public/              # Arquivos públicos estáticos (favicon, manifest)
.env.example
package.json
README.md
=======
# Doações – Frontend (Casa São Domingos Sávio)

Landing page de doações (mural solidário, doação em dinheiro, doação de itens e cadastro de voluntários) em **Next.js (App Router) + TypeScript**, organizada em camadas seguindo **SOLID**.

## Como executar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint       # inclui as regras de dependência entre camadas
npm run typecheck
npm test
```

Requer Node.js 20+.

## Arquitetura

```
src/
├── app/                 # Next.js: layout.tsx e page.tsx (server component)
├── styles/              # base.css e landing.css (ordem de import importa)
├── domain/              # NÚCLEO – não depende de nada
│   ├── entities/        #   MuralBrick, MoneyDonation, ItemDonation, Volunteer
│   ├── repositories/    #   contratos (interfaces) de persistência
│   └── services/        #   regras puras (cor do tijolo, valor final da doação)
├── application/         # CASOS DE USO – dependem só de domain e de ports
│   ├── ports/           #   IdGenerator
│   ├── use-cases/       #   GetMuralBricks, RegisterMoneyDonation, ...
│   └── dependencies.ts  #   o que a UI pode pedir ao sistema
├── infrastructure/      # IMPLEMENTAÇÕES concretas (hoje, em memória)
│   ├── repositories/
│   ├── services/
│   ├── seed/
│   └── container.ts     #   composition root: único lugar que faz `new`
└── presentation/        # UI React
    ├── config/          #   dados de tela (valores, categorias, menu…)
    ├── hooks/           #   lógica de tela (fluxos dos modais, formulário…)
    ├── providers/       #   injeção de dependência via Context
    ├── components/      #   componentes só de renderização
    └── screens/         #   composição da página
```

**Regra de dependência:** `presentation → application → domain` e `infrastructure → application/domain`. O ESLint falha se uma camada interna importar uma externa (veja `eslint.config.mjs`).

### Como cada princípio aparece no código

| Princípio | Onde |
|---|---|
| **S**ingle Responsibility | Componentes só renderizam; hooks cuidam do estado/fluxo; use cases das regras; repositórios da persistência. Modais divididos por etapa. |
| **O**pen/Closed | Categorias de item, formas de entrega, valores, métodos de pagamento e menu são **dados** em `presentation/config`. Adicionar um item não exige mexer em componentes. A cor dos tijolos é uma estratégia (`BrickColorPicker`). |
| **L**iskov | Qualquer implementação de `MuralRepository` & cia. (memória, HTTP…) pode substituir outra sem mudar os use cases. |
| **I**nterface Segregation | `MuralReader` / `MuralWriter` separados; cada repositório tem só o que o seu use case precisa. |
| **D**ependency Inversion | Use cases dependem de interfaces; a UI recebe os use cases por `DependenciesProvider`; só `infrastructure/container.ts` conhece as classes concretas. |

## Receitas

**Ligar a uma API real:** crie, por exemplo, `HttpMuralRepository implements MuralRepository` em `infrastructure/repositories/` e troque a linha correspondente em `infrastructure/container.ts`. Nenhum use case, hook ou componente muda.

**Novo meio de pagamento:** adicione o valor em `PaymentMethod` (`domain/entities/money-donation.ts`) e em `PAYMENT_METHODS` (`presentation/config/money-donation.ts`).

**Nova categoria de item ou forma de entrega:** adicione o id no tipo em `domain/entities/item-donation.ts` e uma entrada em `ITEM_CATEGORIES` / `DELIVERY_METHODS` (`presentation/config/item-donation.ts`).

**Nova regra de cor do mural:** implemente `BrickColorPicker` e injete em `container.ts`.

## Testes

- Use cases e regras de domínio: testes unitários com repositórios em memória.
- `home-screen.test.tsx`: fluxos completos (doar dinheiro, doar itens, voluntário) com Testing Library.
>>>>>>> 39d4c45 (feat: new main)
