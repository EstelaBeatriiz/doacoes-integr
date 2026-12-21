
import { Router } from 'express';
import { AdminAuthController } from '../controllers/admin-auth.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();
const controller = new AdminAuthController();

router.post('/login', controller.login);
router.get('/me', authMiddleware, controller.perfil);

export default router;
