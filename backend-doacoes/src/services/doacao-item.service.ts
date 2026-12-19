import {
  DoacaoItem,
  CriarDoacaoItemDTO,
  AtualizarDoacaoItemDTO,
} from '../models/DoacaoItem';
import { DoacaoItemRepository } from '../repositories/doacao-item.repository';
import { DoadorRepository } from '../repositories/doador.repository';

export class DoacaoItemService {
  constructor(
    private readonly doacaoItemRepository: DoacaoItemRepository,
    private readonly doadorRepository: DoadorRepository
  ) {}

  async criar(dados: CriarDoacaoItemDTO): Promise<DoacaoItem> {
    const doador = await this.doadorRepository.buscarPorId(dados.doadorId);
    if (!doador) {
      throw new Error('Doador não encontrado.');
    }

    if (dados.quantidade <= 0) {
      throw new Error('A quantidade de itens deve ser maior que zero.');
    }

    return this.doacaoItemRepository.criar(dados);
  }

  async listar(busca?: string): Promise<DoacaoItem[]> {
    return this.doacaoItemRepository.listar(busca);
  }

  async buscarPorId(id: number): Promise<DoacaoItem | null> {
    return this.doacaoItemRepository.buscarPorId(id);
  }

  async atualizar(
    id: number,
    dados: AtualizarDoacaoItemDTO
  ): Promise<DoacaoItem | null> {
    return this.doacaoItemRepository.atualizar(id, dados);
  }

  async excluir(id: number): Promise<boolean> {
    return this.doacaoItemRepository.excluir(id);
  }
}