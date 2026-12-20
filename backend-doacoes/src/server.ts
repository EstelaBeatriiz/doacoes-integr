import dotenv from 'dotenv';
dotenv.config();

import { app } from './app';

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log('Doações • BACK-END API REST');
  console.log(`Servidor iniciado na porta ${PORT}`);
  console.log(`Documentação: /api-docs`);
  console.log(`Healthcheck: /api/health`);
});