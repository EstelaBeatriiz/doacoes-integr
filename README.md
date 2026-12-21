# PSI Doações: Módulo de Doações (Casa São Domingos Sávio)

- **Aplicação publicada:** https://psi-doacoes-frontend.onrender.com
- **Área do gestor:** https://psi-doacoes-frontend.onrender.com/admin/login
- **Documentação da API (Swagger, OpenAPI 3.1):** `https://psi-doacoes-api.onrender.com/api-docs`
- Backend: [backend-doacoes](backend-doacoes/README.md) · Frontend: [frontend-doacoes](frontend-doacoes/README.md)

## Funcionalidades
- Doação em dinheiro por **Pix**, com QR Code e copia e cola. A descrição é obrigatória.
- **Mural:** somente doações **recorrentes** de no mínimo **R$ 100**, autorizadas pelo doador e **confirmadas pelo gestor**.
- Doação de itens com responsável pela entrega, telefone, data e horário.
- Cadastro de voluntários.
- Painel do gestor protegido por JWT, com totais e acompanhamento de entregas e Pix.

## Limitações conhecidas
- O Pix é estático: não há confirmação automática nem débito recorrente. O gestor confere o extrato e confirma no painel.
- A integração com o Módulo Principal (Core) não foi testada de ponta a ponta. O login do gestor é próprio deste módulo.

## Testes
| Verificação | Resultado (21/12/2026) |
|---|---|
| Testes do frontend (`npm test`) | 15 de 15 aprovados |
| Checagem de tipos do frontend | sem erros |
| Build do frontend | concluído |
| Compilação TypeScript do backend | sem erros (cliente Prisma gerado sem motor) |
| Fluxos com banco de dados real | a validar no ambiente publicado |
