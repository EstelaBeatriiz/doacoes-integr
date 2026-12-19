import { DoadorRepository } from './doador.repository';
import { DoacaoFinanceiraRepository } from './doacao-finaceira.repository';
import { DoacaoItemRepository } from './doacao-item.repository';
import { MuralDoadorRepository } from './mural-doador.repository';

import { DoadorService } from '../services/doador.service';
import { DoacaoFinanceiraService } from '../services/doacao-financeira.service';
import { DoacaoItemService } from '../services/doacao-item.service';
import { MuralDoadorService } from '../services/mural-doador.services';

import { DoadorController } from '../controllers/doador.controller';
import { DoacaoFinanceiraController } from '../controllers/doacao-financeira.controller';
import { DoacaoItemController } from '../controllers/doacao-item.controller';
import { MuralDoadorController } from '../controllers/mural-doador.controller';

// Repositórios com persistência Prisma ORM
export const doadorRepository = new DoadorRepository();
export const doacaoFinanceiraRepository = new DoacaoFinanceiraRepository();
export const doacaoItemRepository = new DoacaoItemRepository();
export const muralDoadorRepository = new MuralDoadorRepository();

// Services (Recebem os repositórios diretamente via injeção de dependência)
export const doadorService = new DoadorService(doadorRepository);
export const doacaoFinanceiraService = new DoacaoFinanceiraService(
  doacaoFinanceiraRepository,
  doadorRepository
);
export const doacaoItemService = new DoacaoItemService(
  doacaoItemRepository,
  doadorRepository
);

export const muralDoadorService = new MuralDoadorService(
  muralDoadorRepository,
  doadorRepository,
  doacaoFinanceiraRepository,
  doacaoItemRepository
);

// Controllers
export const doadorController = new DoadorController(doadorService);
export const doacaoFinanceiraController = new DoacaoFinanceiraController(doacaoFinanceiraService);
export const doacaoItemController = new DoacaoItemController(doacaoItemService);
export const muralDoadorController = new MuralDoadorController(muralDoadorService);