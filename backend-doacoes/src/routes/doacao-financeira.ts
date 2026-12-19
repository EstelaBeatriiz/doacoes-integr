import { Router } from 'express';
import { DoacaoFinanceiraRepository } from '../repositories/doacao-finaceira.repository';
import { DoadorRepository } from '../repositories/doador.repository';
import { DoacaoFinanceiraService } from '../services/doacao-financeira.service';
import { DoacaoFinanceiraController } from '../controllers/doacao-financeira.controller';

const router = Router();

const doacaoFinanceiraRepository = new DoacaoFinanceiraRepository();
const doadorRepository = new DoadorRepository();
const doacaoFinanceiraService = new DoacaoFinanceiraService(
  doacaoFinanceiraRepository,
  doadorRepository
);
const doacaoFinanceiraController = new DoacaoFinanceiraController(doacaoFinanceiraService);

router.post('/', doacaoFinanceiraController.criar);
router.get('/', doacaoFinanceiraController.listar);
router.get('/:id', doacaoFinanceiraController.buscarPorId);
router.put('/:id', doacaoFinanceiraController.atualizar);
router.delete('/:id', doacaoFinanceiraController.excluir);

export default router;