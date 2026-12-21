import { Router } from 'express';
import doadorRoutes from './doador.routes';
import doacaoFinanceiraRoutes from './doacao-financeira';
import doacaoItemRoutes from './doacao-itens.routes';
import muralDoadorRoutes from './mural-doador.routes';
import adminAuthRoutes from './admin-auth.routes';
import { prisma } from '../config/database';
import publicoRoutes from './publico.routes';
import { authMiddleware } from '../middlewares/auth.middleware';

const routes = Router();

routes.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

routes.use('/publico', publicoRoutes);
routes.use('/doadores', authMiddleware, doadorRoutes);
routes.use('/doacoes-financeiras', authMiddleware, doacaoFinanceiraRoutes);
routes.use('/doacoes-itens', authMiddleware, doacaoItemRoutes);
routes.use('/mural', authMiddleware, muralDoadorRoutes);
routes.use('/admin', adminAuthRoutes);
routes.get('/voluntarios', authMiddleware, async (_req, res) => {
  res.json(await prisma.voluntario.findMany({ orderBy: { criadoEm: 'desc' } }));
});
routes.post('/voluntarios', async (req, res, next) => {
  try {
    const nome = String(req.body.nome ?? '').trim();
    const email = String(req.body.email ?? '').trim().toLowerCase();
    if (!nome || !email) { res.status(400).json({ mensagem: 'Nome e e-mail são obrigatórios.' }); return; }
    const voluntario = await prisma.voluntario.create({ data: { nome, email, telefone: req.body.telefone || null, interesse: req.body.interesse || null } });
    res.status(201).json(voluntario);
  } catch (error) { next(error); }
});

export default routes;