import { Router } from 'express';
import doadorRoutes from './doador.routes';
import doacaoFinanceiraRoutes from './doacao-financeira';
import doacaoItemRoutes from './doacao-itens.routes';
import muralDoadorRoutes from './mural-doador.routes';
import adminAuthRoutes from './admin-auth.routes';
import { prisma } from '../config/database';

const routes = Router();

routes.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

routes.use('/doadores', doadorRoutes);
routes.use('/doacoes-financeiras', doacaoFinanceiraRoutes);
routes.use('/doacoes-itens', doacaoItemRoutes);
routes.use('/mural', muralDoadorRoutes);
routes.use('/admin', adminAuthRoutes);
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