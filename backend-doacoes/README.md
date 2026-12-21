# API de Doações (PSI)

Node.js, Express, TypeScript, Prisma, PostgreSQL, JWT e Swagger (OpenAPI 3.1).

## Variáveis de ambiente
| Nome | Uso |
|---|---|
| `DATABASE_URL` | conexão PostgreSQL |
| `JWT_SECRET` | chave do login do gestor (longa e aleatória) |
| `CORS_ORIGIN` | endereço do frontend |
| `PIX_CHAVE` | chave Pix que recebe as doações (telefone no formato `+5583999999999`) |
| `PIX_NOME` / `PIX_CIDADE` | recebedor (até 25 e 15 caracteres) |

## Executar localmente
```bash
cp .env.example .env
npm ci
npx prisma generate
npx prisma db push
npm run prisma:seed
npm run dev
```
API em `http://localhost:3000/api` e Swagger em `http://localhost:3000/api-docs`.

### Com Docker Compose
```bash
docker compose up -d --build
```
API em `http://localhost:3004`.

### Criar o gestor
Defina `ADMIN_NOME`, `ADMIN_EMAIL` e `ADMIN_SENHA` (12 caracteres ou mais) e execute `npx tsx prisma/seed-admin.ts`.

## Rotas
| Acesso | Rotas |
|---|---|
| Público | `GET /api/health`, `GET /api/publico/mural`, `POST /api/publico/doacoes-financeiras`, `POST /api/publico/doacoes-itens`, `POST /api/voluntarios`, `POST /api/admin/login` |
| Gestor (`Authorization: Bearer <token>`) | `/api/doadores`, `/api/doacoes-financeiras`, `/api/doacoes-itens`, `/api/mural`, `GET /api/voluntarios`, `GET /api/admin/me` |

Ao publicar uma nova versão, execute `npx prisma db push` (o `Dockerfile` já faz isso) para criar a coluna `recorrente`.
