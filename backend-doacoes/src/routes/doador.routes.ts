import { Router } from 'express';
import { DoadorRepository } from '../repositories/doador.repository';
import { DoadorService } from '../services/doador.service';
import { DoadorController } from '../controllers/doador.controller';

const router = Router();

const doadorRepository = new DoadorRepository();
const doadorService = new DoadorService(doadorRepository);
const doadorController = new DoadorController(doadorService);

router.post('/', doadorController.criar);
router.get('/', doadorController.listar);
router.get('/:id', doadorController.buscarPorId);
router.put('/:id', doadorController.atualizar);
router.delete('/:id', doadorController.excluir);

export default router;