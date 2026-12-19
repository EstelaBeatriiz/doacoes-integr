import { Doador, CriarDoadorDTO, AtualizarDoadorDTO } from '../models/doador';
import { DoadorRepository } from '../repositories/doador.repository';

export class DoadorService {
  constructor(private readonly doadorRepository: DoadorRepository) {}

  async criar(dados: CriarDoadorDTO): Promise<Doador> {
    if (dados.email) {
      const existente = await this.doadorRepository.buscarPorEmail(dados.email);
      if (existente) {
        throw new Error('Já existe um doador cadastrado com este e-mail.');
      }
    }
    return this.doadorRepository.criar(dados);
  }

  async listar(busca?: string): Promise<Doador[]> {
    return this.doadorRepository.listar(busca);
  }

  async buscarPorId(id: number): Promise<Doador | null> {
    return this.doadorRepository.buscarPorId(id);
  }

  async atualizar(id: number, dados: AtualizarDoadorDTO): Promise<Doador | null> {
    if (dados.email) {
      const existente = await this.doadorRepository.buscarPorEmail(dados.email);
      if (existente && existente.id !== id) {
        throw new Error('Já existe outro doador cadastrado com este e-mail.');
      }
    }
    return this.doadorRepository.atualizar(id, dados);
  }

  async excluir(id: number): Promise<boolean> {
    return this.doadorRepository.excluir(id);
  }
}