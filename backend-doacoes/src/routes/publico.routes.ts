// Rotas abertas ao público. Todo o restante da API exige login do gestor.
import { Router } from 'express';
import QRCode from 'qrcode';
import { prisma } from '../config/database';
import { AppError } from '../utils/AppError';
import { gerarPix } from '../utils/pix';

export const VALOR_MINIMO_MURAL = 100;
export const STATUS_CONFIRMADA = ['confirmada', 'CONFIRMADA', 'PAGO', 'pago'];

const router = Router();
const texto = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max);

async function obterDoador(nome: string, email?: string, telefone?: string) {
  if (email) {
    const existente = await prisma.doador.findUnique({ where: { email } });
    if (existente) return existente;
  }
  return prisma.doador.create({ data: { nome, email: email || null, telefone: telefone || null } });
}

router.post('/doacoes-financeiras', async (req, res) => {
  const valor = Math.round(Number(req.body.valor) * 100) / 100;
  const descricao = texto(req.body.descricao);
  const recorrente = req.body.recorrente === true;

  if (!Number.isFinite(valor) || valor < 1 || valor > 100000) throw new AppError('Informe um valor entre R$ 1 e R$ 100.000.', 400);
  if (!descricao) throw new AppError('A descrição é obrigatória.', 400);

  const doador = await obterDoador(texto(req.body.nome, 80) || 'Anônimo', texto(req.body.email, 120).toLowerCase());
  const doacao = await prisma.doacaoFinanceira.create({
    data: { doadorId: doador.id, valor, formaPagamento: 'Pix', status: 'pendente', descricao, recorrente },
  });

  // Regra do mural: somente doação recorrente de no mínimo R$ 100.
  const elegivelMural = recorrente && valor >= VALOR_MINIMO_MURAL;
  if (elegivelMural && req.body.mostrarNoMural === true) {
    await prisma.muralDoador.create({ data: { doadorId: doador.id, doacaoFinanceiraId: doacao.id } });
  }

  const chave = process.env.PIX_CHAVE;
  let pix = null;
  if (chave) {
    const copiaECola = gerarPix({
      chave,
      nome: process.env.PIX_NOME || 'Casa Sao Domingos Savio',
      cidade: process.env.PIX_CIDADE || 'Joao Pessoa',
      valor,
      txid: `DOA${doacao.id}`,
    });
    const qrCode = await QRCode.toDataURL(copiaECola, { width: 320, margin: 2 });
    await prisma.doacaoFinanceira.update({ where: { id: doacao.id }, data: { codigoPix: copiaECola, qrCode } });
    pix = { copiaECola, qrCode };
  }

  res.status(201).json({ id: doacao.id, elegivelMural, pix });
});

router.post('/doacoes-itens', async (req, res) => {
  const descricao = texto(req.body.descricao, 500);
  const quantidade = Number(req.body.quantidade);
  const responsavelEntrega = texto(req.body.responsavelEntrega, 80);
  const telefone = texto(req.body.telefone, 30);
  const dataDisponibilidade = texto(req.body.dataDisponibilidade, 10);
  const horarioDisponibilidade = texto(req.body.horarioDisponibilidade, 5);

  if (!descricao || !responsavelEntrega || !telefone || !dataDisponibilidade || !horarioDisponibilidade) {
    throw new AppError('Preencha descrição, responsável, telefone, data e horário.', 400);
  }
  if (!Number.isInteger(quantidade) || quantidade < 1) throw new AppError('Quantidade inválida.', 400);

  const doador = await obterDoador(texto(req.body.nome, 80) || 'Anônimo', undefined, telefone);
  const item = await prisma.doacaoItem.create({
    data: {
      doadorId: doador.id, descricao, quantidade, responsavelEntrega, dataDisponibilidade, horarioDisponibilidade,
      precisaTransporte: req.body.precisaTransporte === true,
      endereco: texto(req.body.endereco) || null,
      status: 'Pendente',
    },
  });
  res.status(201).json({ id: item.id });
});

router.get('/mural', async (_req, res) => {
  const registros = await prisma.muralDoador.findMany({
    where: {
      visivel: true,
      doacaoFinanceira: { recorrente: true, valor: { gte: VALOR_MINIMO_MURAL }, status: { in: STATUS_CONFIRMADA } },
    },
    include: { doador: true, doacaoFinanceira: true },
    orderBy: { dataDoacao: 'desc' },
  });
  res.json(registros.map((r) => ({
    id: r.id,
    nome: r.doador.nome,
    mensagem: r.doacaoFinanceira?.descricao ?? '',
    valor: Number(r.doacaoFinanceira?.valor),
  })));
});

export default router;
