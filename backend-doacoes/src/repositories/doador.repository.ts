import { prisma } from '../config/database';
import { Doador } from '../models/doador';
import { Doador as DoadorPrisma } from '@prisma/client';

export class DoadorRepository {
  private mapearParaDominio(doador: DoadorPrisma): Doador {
    return {
      id: doador.id,
      coreUsuarioId: doador.coreUsuarioId || undefined,
      nome: doador.nome,
      email: doador.email || undefined,
      telefone: doador.telefone || undefined,
      criadoEm: doador.criadoEm,
      atualizadoEm: doador.atualizadoEm,
    };
  }

  async criar(dados: Omit<Doador, 'id' | 'criadoEm' | 'atualizadoEm'>): Promise<Doador> {
    const doador = await prisma.doador.create({
      data: {
        coreUsuarioId: dados.coreUsuarioId,
        nome: dados.nome,
        email: dados.email,
        telefone: dados.telefone,
      },
    });
    return this.mapearParaDominio(doador);
  }

  async listar(busca?: string): Promise<Doador[]> {
    if (!busca) {
      const doadores = await prisma.doador.findMany({
        orderBy: { nome: 'asc' },
      });
      return doadores.map((d) => this.mapearParaDominio(d));
    }

    const termo = busca.trim();
    const doadores = await prisma.doador.findMany({
      where: {
        OR: [
          { nome: { contains: termo, mode: 'insensitive' } },
          { email: { contains: termo, mode: 'insensitive' } },
          { telefone: { contains: termo, mode: 'insensitive' } },
        ],
      },
      orderBy: { nome: 'asc' },
    });
    return doadores.map((d) => this.mapearParaDominio(d));
  }

  async buscarPorId(id: number): Promise<Doador | null> {
    const doador = await prisma.doador.findUnique({
      where: { id },
    });
    return doador ? this.mapearParaDominio(doador) : null;
  }

  async buscarPorEmail(email: string): Promise<Doador | null> {
    const doador = await prisma.doador.findUnique({
      where: { email },
    });
    return doador ? this.mapearParaDominio(doador) : null;
  }

  async atualizar(
    id: number,
    dados: Partial<Omit<Doador, 'id' | 'criadoEm' | 'atualizadoEm'>>
  ): Promise<Doador | null> {
    try {
      const doador = await prisma.doador.update({
        where: { id },
        data: dados,
      });
      return this.mapearParaDominio(doador);
    } catch {
      return null;
    }
  }

  async excluir(id: number): Promise<boolean> {
    try {
      await prisma.doador.delete({
        where: { id },
      });
      return true;
    } catch {
      return false;
    }
  }
}