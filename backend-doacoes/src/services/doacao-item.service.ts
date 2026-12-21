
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

    if (!dados.descricao?.trim()) {
      throw new Error('A descrição dos itens é obrigatória.');
    }

    if (!Number.isInteger(dados.quantidade) || dados.quantidade < 1) {
      throw new Error('A quantidade deve ser um número inteiro maior que zero.');
    }

    if (!dados.responsavelEntrega?.trim()) {
      throw new Error('O responsável pela entrega é obrigatório.');
    }

    if (!dados.dataDisponibilidade) {
      throw new Error('A data disponível é obrigatória.');
    }

    if (!dados.horarioDisponibilidade) {
      throw new Error('O horário disponível é obrigatório.');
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
