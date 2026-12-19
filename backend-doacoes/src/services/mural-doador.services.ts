import {
  MuralDoador,
  CriarMuralDoadorDTO,
  AtualizarMuralDoadorDTO,
} from '../models/MuralDoador';
import { MuralDoadorRepository } from '../repositories/mural-doador.repository';
import { DoadorRepository } from '../repositories/doador.repository';
import { DoacaoFinanceiraRepository } from '../repositories/doacao-finaceira.repository';
import { DoacaoItemRepository } from '../repositories/doacao-item.repository';

export class MuralDoadorService {
  constructor(
    private readonly muralDoadorRepository: MuralDoadorRepository,
    private readonly doadorRepository: DoadorRepository,
    private readonly doacaoFinanceiraRepository: DoacaoFinanceiraRepository,
    private readonly doacaoItemRepository: DoacaoItemRepository
  ) {}

  async criar(dados: CriarMuralDoadorDTO): Promise<MuralDoador> {
    const doador = await this.doadorRepository.buscarPorId(dados.doadorId);
    if (!doador) {
      throw new Error('Doador não encontrado.');
    }

    if (dados.doacaoFinanceiraId) {
      const doacaoFin = await this.doacaoFinanceiraRepository.buscarPorId(
        dados.doacaoFinanceiraId
      );
      if (!doacaoFin) {
        throw new Error('Doação financeira vinculada não encontrada.');
      }
    }

    if (dados.doacaoItemId) {
      const doacaoItem = await this.doacaoItemRepository.buscarPorId(
        dados.doacaoItemId
      );
      if (!doacaoItem) {
        throw new Error('Doação de item vinculada não encontrada.');
      }
    }

    return this.muralDoadorRepository.criar(dados);
  }

  async listar(apenasVisiveis?: boolean): Promise<MuralDoador[]> {
    return this.muralDoadorRepository.listar(apenasVisiveis);
  }

  async buscarPorId(id: number): Promise<MuralDoador | null> {
    return this.muralDoadorRepository.buscarPorId(id);
  }

  async atualizar(
    id: number,
    dados: AtualizarMuralDoadorDTO
  ): Promise<MuralDoador | null> {
    return this.muralDoadorRepository.atualizar(id, dados);
  }

  async excluir(id: number): Promise<boolean> {
    return this.muralDoadorRepository.excluir(id);
  }
}