import {
  DoacaoFinanceira,
  CriarDoacaoFinanceiraDTO,
  AtualizarDoacaoFinanceiraDTO,
} from '../models/DoacaoFinanceira';
import { DoacaoFinanceiraRepository } from '../repositories/doacao-finaceira.repository';
import { DoadorRepository } from '../repositories/doador.repository';

export class DoacaoFinanceiraService {
  constructor(
    private readonly doacaoFinanceiraRepository: DoacaoFinanceiraRepository,
    private readonly doadorRepository: DoadorRepository
  ) {}

  async criar(dados: CriarDoacaoFinanceiraDTO): Promise<DoacaoFinanceira> {
    const doador = await this.doadorRepository.buscarPorId(dados.doadorId);
    if (!doador) {
      throw new Error('Doador não encontrado.');
    }

    if (dados.valor <= 0) {
      throw new Error('O valor da doação deve ser maior que zero.');
    }

    return this.doacaoFinanceiraRepository.criar(dados);
  }

  async listar(busca?: string): Promise<DoacaoFinanceira[]> {
    return this.doacaoFinanceiraRepository.listar(busca);
  }

  async buscarPorId(id: number): Promise<DoacaoFinanceira | null> {
    return this.doacaoFinanceiraRepository.buscarPorId(id);
  }

  async atualizar(
    id: number,
    dados: AtualizarDoacaoFinanceiraDTO
  ): Promise<DoacaoFinanceira | null> {
    return this.doacaoFinanceiraRepository.atualizar(id, dados);
  }

  async excluir(id: number): Promise<boolean> {
    return this.doacaoFinanceiraRepository.excluir(id);
  }
}