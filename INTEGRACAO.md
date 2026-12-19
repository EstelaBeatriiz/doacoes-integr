# Integração frontend + backend

## O que foi conectado

- Frontend Next.js configurado para chamar a API Express por `NEXT_PUBLIC_API_URL`.
- Cadastro de doadores, doações financeiras e doações de itens agora usa os endpoints REST e persiste via Prisma/PostgreSQL.
- Publicação e leitura do mural usam os registros persistidos no banco; os tijolos estáticos deixaram de alimentar a aplicação em execução.
- Cadastro de voluntários agora grava os dados em uma tabela `voluntarios` no PostgreSQL.
- Corrigida a rota de doações de itens, que anteriormente instanciava o controller de doação financeira.
- Corrigido o tratamento de mensagens de erro da API no frontend e adicionados feedbacks para falhas nos formulários.
- Seed passa a ignorar a carga quando o banco já contém doadores, evitando duplicação em reinicializações.
- O passo de pagamento não exibe mais QR Code/código Pix fictício. A solicitação é registrada como `PENDENTE`.

## Executar localmente

### Backend

```bash
cd backend-doacoes
cp .env.example .env
npm ci
npx prisma generate
npx prisma db push
npm run prisma:seed
npm run dev
```

API: `http://localhost:3000/api`  
Healthcheck: `http://localhost:3000/api/health`  
Swagger: `http://localhost:3000/api-docs`

### Frontend

Em outro terminal:

```bash
cd frontend-doacoes
cp .env.example .env.local
npm ci
npm run dev
```

Frontend: `http://localhost:3001`

## Variáveis de ambiente

Backend (`backend-doacoes/.env`):

- `PORT`: porta da API (padrão `3000`).
- `DATABASE_URL`: conexão PostgreSQL usada pelo Prisma.
- `CORS_ORIGIN`: origem do frontend (localmente `http://localhost:3001`).
- `JWT_SECRET`: chave a definir com valor aleatório forte em produção. O projeto recebido ainda não possui fluxo de login implementado.
- `NODE_ENV`: `development` ou `production`.

Frontend (`frontend-doacoes/.env.local`):

- `NEXT_PUBLIC_API_URL=http://localhost:3000/api` (ajustar para a URL pública da API no deploy).

## Pendências e limites conhecidos

- Não existe gateway de pagamento integrado. Pix, cartão e boleto são registrados apenas como solicitações `PENDENTE`; não há cobrança, QR Code Pix real, confirmação bancária ou webhook. Para isso, são necessárias credenciais e integração com um provedor de pagamentos.
- O botão de acesso administrativo existente ainda não tem tela, endpoint de login, modelo de usuário ou política de autorização conectada. O `JWT_SECRET` sozinho não implementa autenticação.
- O backend fornecido não tinha tabela/rotas de voluntários; foi acrescentada persistência e rota de criação. A interface existente só oferece cadastro, não um painel de gerenciamento.
- O fluxo de doação de itens salva um pacote por envio (`quantidade = 1`); categoria, volume, detalhes e modalidade são preservados na descrição. O formulário atual não solicita quantidade numérica.
- Não foi possível executar os testes/build nesta sessão porque `npm ci` nos dois projetos excedeu o limite de tempo disponível para instalação. É necessário executar `npm ci`, `npm run typecheck`, `npm test`, `npm run build` (frontend) e `npm run build` (backend) no ambiente com acesso ao registry. A aplicação também depende de um PostgreSQL disponível e configurado.
