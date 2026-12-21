# Doações: Frontend (Next.js + TypeScript)

Publicado em https://psi-doacoes-frontend.onrender.com

## Executar
```bash
cp .env.example .env.local   # NEXT_PUBLIC_API_URL=http://localhost:3000/api
npm ci
npm run dev                  # http://localhost:3001
npm test && npm run typecheck && npm run build
```

## Telas
- `/` página pública: doação por Pix, itens, mural e voluntariado.
- `/admin/login` acesso do gestor.
- `/admin` visão geral com totais.
- `/admin/acompanhamento` entregas a combinar e Pix a conferir.

## Organização
`domain` (regras, como a do mural) → `application` (casos de uso) → `infrastructure` (API) e `presentation` (telas).
