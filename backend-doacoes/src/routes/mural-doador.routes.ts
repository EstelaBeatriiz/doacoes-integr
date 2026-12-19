import { Router } from 'express';
import { MuralDoadorRepository } from '../repositories/mural-doador.repository';
import { DoadorRepository } from '../repositories/doador.repository';
import { DoacaoFinanceiraRepository } from '../repositories/doacao-finaceira.repository';
import { DoacaoItemRepository } from '../repositories/doacao-item.repository';
import { MuralDoadorService } from '../services/mural-doador.services';
import { MuralDoadorController } from '../controllers/mural-doador.controller';

const router = Router();

const muralDoadorRepository = new MuralDoadorRepository();
const doadorRepository = new DoadorRepository();
const doacaoFinanceiraRepository = new DoacaoFinanceiraRepository();
const doacaoItemRepository = new DoacaoItemRepository();

const muralDoadorService = new MuralDoadorService(
  muralDoadorRepository,
  doadorRepository,
  doacaoFinanceiraRepository,
  doacaoItemRepository
);

const muralDoadorController = new MuralDoadorController(muralDoadorService);

router.post('/', muralDoadorController.criar);
router.get('/', muralDoadorController.listar);
router.get('/:id', muralDoadorController.buscarPorId);
router.put('/:id', muralDoadorController.atualizar);
router.delete('/:id', muralDoadorController.excluir);

export default router;