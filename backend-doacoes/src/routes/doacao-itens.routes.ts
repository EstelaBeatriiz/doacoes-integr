import { Router } from 'express';
import { DoacaoItemRepository } from '../repositories/doacao-item.repository';
import { DoadorRepository } from '../repositories/doador.repository';
import { DoacaoItemService } from '../services/doacao-item.service';
import { DoacaoItemController } from '../controllers/doacao-item.controller';

const router = Router();
const service = new DoacaoItemService(new DoacaoItemRepository(), new DoadorRepository());
const controller = new DoacaoItemController(service);
router.post('/', controller.criar);
router.get('/', controller.listar);
router.get('/:id', controller.buscarPorId);
router.put('/:id', controller.atualizar);
router.delete('/:id', controller.excluir);
export default router;
