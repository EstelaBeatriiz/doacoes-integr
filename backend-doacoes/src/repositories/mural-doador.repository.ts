import { prisma } from '../config/database';
import { MuralDoador } from '../models/MuralDoador';
import { MuralDoador as MuralDoadorPrisma } from '@prisma/client';

export class MuralDoadorRepository {
  private mapearParaDominio(mural: MuralDoadorPrisma): MuralDoador {
    return {
      id: mural.id,
      doadorId: mural.doadorId,
      doacaoFinanceiraId: mural.doacaoFinanceiraId || undefined,
      doacaoItemId: mural.doacaoItemId || undefined,
      dataDoacao: mural.dataDoacao,
      visivel: mural.visivel,
      criadoEm: mural.criadoEm,
    };
  }

  async criar(dados: Omit<MuralDoador, 'id' | 'criadoEm'>): Promise<MuralDoador> {
    const mural = await prisma.muralDoador.create({
      data: {
        doadorId: dados.doadorId,
        doacaoFinanceiraId: dados.doacaoFinanceiraId,
        doacaoItemId: dados.doacaoItemId,
        dataDoacao: dados.dataDoacao,
        visivel: dados.visivel,
      },
    });
    return this.mapearParaDominio(mural);
  }

  async listar(apenasVisiveis?: boolean): Promise<MuralDoador[]> {
    const registros = await prisma.muralDoador.findMany({
      where: apenasVisiveis !== undefined ? { visivel: apenasVisiveis } : undefined,
      orderBy: { dataDoacao: 'desc' },
    });
    return registros.map((m) => this.mapearParaDominio(m));
  }

  async buscarPorId(id: number): Promise<MuralDoador | null> {
    const mural = await prisma.muralDoador.findUnique({
      where: { id },
    });
    return mural ? this.mapearParaDominio(mural) : null;
  }

  async atualizar(
    id: number,
    dados: Partial<Omit<MuralDoador, 'id' | 'criadoEm'>>
  ): Promise<MuralDoador | null> {
    try {
      const mural = await prisma.muralDoador.update({
        where: { id },
        data: dados,
      });
      return this.mapearParaDominio(mural);
    } catch {
      return null;
    }
  }

  async excluir(id: number): Promise<boolean> {
    try {
      await prisma.muralDoador.delete({
        where: { id },
      });
      return true;
    } catch {
      return false;
    }
  }
}