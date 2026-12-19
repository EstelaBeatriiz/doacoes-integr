import express from 'express';
import 'express-async-errors';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { swaggerDocument } from './config/swagger';
import routes from './routes';
import { errorMiddleware } from './middlewares/error.middleware';

export const app = express();

// Configurações de Middlewares Globais
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const swaggerOptions = {
  customSiteTitle: 'PSI Doações • API Docs',
};

// =================================================================
// 📖 DOCUMENTAÇÃO SWAGGER UI
// =================================================================
app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocument, swaggerOptions)
);
app.use('/docs', (_req, res) => {
  res.redirect('/api-docs');
});

// =================================================================
// 🚀 ENDPOINT INICIAL DA API
// =================================================================
const respostaInicialServidor = {
  projeto: 'PSI Doações • API REST',
  versao: '1.0.0',
  descricao:
    'API REST para gestão de doadores, doações financeiras, doações de itens e mural de doadores.',
  documentacaoSwagger: '/api-docs',
  statusEndpoint: '/api/health',
};

app.get('/', (_req, res) => {
  res.status(200).json(respostaInicialServidor);
});

// =================================================================
// 🛣️ MONTAGEM DAS ROTAS DA APLICAÇÃO
// =================================================================
app.use('/api', routes);
app.use('/', routes);

// Middleware Centralizado de Tratamento de Erros (deve ser o último)
app.use(errorMiddleware);