import { prisma } from '../config/database';
import { DoacaoItem } from '../models/DoacaoItem';
import { DoacaoItem as DoacaoItemPrisma } from '@prisma/client';

export class DoacaoItemRepository {
  private mapearParaDominio(item: DoacaoItemPrisma): DoacaoItem {
    return {
      id: item.id,
      doadorId: item.doadorId,
      descricao: item.descricao,
      quantidade: item.quantidade,
      precisaTransporte: item.precisaTransporte,
      endereco: item.endereco || undefined,
      status: item.status,
      dataRecebimento: item.dataRecebimento || undefined,
      criadoEm: item.criadoEm,
      atualizadoEm: item.atualizadoEm,
    };
  }

  async criar(
    dados: Omit<DoacaoItem, 'id' | 'criadoEm' | 'atualizadoEm'>
  ): Promise<DoacaoItem> {
    const item = await prisma.doacaoItem.create({
      data: {
        doadorId: dados.doadorId,
        descricao: dados.descricao,
        quantidade: dados.quantidade,
        precisaTransporte: dados.precisaTransporte,
        endereco: dados.endereco,
        status: dados.status,
        dataRecebimento: dados.dataRecebimento,
      },
    });
    return this.mapearParaDominio(item);
  }

  async listar(busca?: string): Promise<DoacaoItem[]> {
    if (!busca) {
      const itens = await prisma.doacaoItem.findMany({
        orderBy: { criadoEm: 'desc' },
      });
      return itens.map((i) => this.mapearParaDominio(i));
    }

    const termo = busca.trim();
    const itens = await prisma.doacaoItem.findMany({
      where: {
        OR: [
          { descricao: { contains: termo, mode: 'insensitive' } },
          { status: { contains: termo, mode: 'insensitive' } },
          { endereco: { contains: termo, mode: 'insensitive' } },
        ],
      },
      orderBy: { criadoEm: 'desc' },
    });
    return itens.map((i) => this.mapearParaDominio(i));
  }

  async buscarPorId(id: number): Promise<DoacaoItem | null> {
    const item = await prisma.doacaoItem.findUnique({
      where: { id },
    });
    return item ? this.mapearParaDominio(item) : null;
  }

  async atualizar(
    id: number,
    dados: Partial<Omit<DoacaoItem, 'id' | 'criadoEm' | 'atualizadoEm'>>
  ): Promise<DoacaoItem | null> {
    try {
      const item = await prisma.doacaoItem.update({
        where: { id },
        data: dados,
      });
      return this.mapearParaDominio(item);
    } catch {
      return null;
    }
  }

  async excluir(id: number): Promise<boolean> {
    try {
      await prisma.doacaoItem.delete({
        where: { id },
      });
      return true;
    } catch {
      return false;
    }
  }
}