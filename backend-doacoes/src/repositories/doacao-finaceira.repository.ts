import { prisma } from '../config/database';
import { DoacaoFinanceira } from '../models/DoacaoFinanceira';
import { DoacaoFinanceira as DoacaoFinanceiraPrisma } from '@prisma/client';

export class DoacaoFinanceiraRepository {
  private mapearParaDominio(doacao: DoacaoFinanceiraPrisma): DoacaoFinanceira {
    return {
      id: doacao.id,
      doadorId: doacao.doadorId,
      valor: Number(doacao.valor),
      formaPagamento: doacao.formaPagamento,
      status: doacao.status,
      descricao: doacao.descricao || undefined,
      recorrente: doacao.recorrente,
      codigoPix: doacao.codigoPix || undefined,
      qrCode: doacao.qrCode || undefined,
      pixExpiraEm: doacao.pixExpiraEm || undefined,
      dataPagamento: doacao.dataPagamento || undefined,
      criadoEm: doacao.criadoEm,
      atualizadoEm: doacao.atualizadoEm,
    };
  }

  async criar(
    dados: Omit<DoacaoFinanceira, 'id' | 'criadoEm' | 'atualizadoEm'>
  ): Promise<DoacaoFinanceira> {
    const doacao = await prisma.doacaoFinanceira.create({
      data: {
        doadorId: dados.doadorId,
        valor: dados.valor,
        formaPagamento: dados.formaPagamento,
        status: dados.status,
        descricao: dados.descricao,
        recorrente: dados.recorrente,
        codigoPix: dados.codigoPix,
        qrCode: dados.qrCode,
        pixExpiraEm: dados.pixExpiraEm,
        dataPagamento: dados.dataPagamento,
      },
    });
    return this.mapearParaDominio(doacao);
  }

  async listar(busca?: string): Promise<DoacaoFinanceira[]> {
    if (!busca) {
      const doacoes = await prisma.doacaoFinanceira.findMany({
        orderBy: { criadoEm: 'desc' },
      });
      return doacoes.map((d) => this.mapearParaDominio(d));
    }

    const termo = busca.trim();
    const doacoes = await prisma.doacaoFinanceira.findMany({
      where: {
        OR: [
          { status: { contains: termo, mode: 'insensitive' } },
          { formaPagamento: { contains: termo, mode: 'insensitive' } },
          { descricao: { contains: termo, mode: 'insensitive' } },
        ],
      },
      orderBy: { criadoEm: 'desc' },
    });
    return doacoes.map((d) => this.mapearParaDominio(d));
  }

  async buscarPorId(id: number): Promise<DoacaoFinanceira | null> {
    const doacao = await prisma.doacaoFinanceira.findUnique({
      where: { id },
    });
    return doacao ? this.mapearParaDominio(doacao) : null;
  }

  async atualizar(
    id: number,
    dados: Partial<Omit<DoacaoFinanceira, 'id' | 'criadoEm' | 'atualizadoEm'>>
  ): Promise<DoacaoFinanceira | null> {
    try {
      const doacao = await prisma.doacaoFinanceira.update({
        where: { id },
        data: dados,
      });
      return this.mapearParaDominio(doacao);
    } catch {
      return null;
    }
  }

  async excluir(id: number): Promise<boolean> {
    try {
      await prisma.doacaoFinanceira.delete({
        where: { id },
      });
      return true;
    } catch {
      return false;
    }
  }
}