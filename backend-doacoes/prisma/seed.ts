import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando seed do banco psi_doacoes...');
  const existing = await prisma.doador.count();
  if (existing > 0) {
    console.log('Banco já possui dados; seed ignorado para evitar duplicações.');
    return;
  }

  // 1. Doadores
  const doadorJoao = await prisma.doador.upsert({
    where: { email: 'joao.silva@email.com' },
    update: {},
    create: {
      coreUsuarioId: 'core-user-001',
      nome: 'João da Silva',
      email: 'joao.silva@email.com',
      telefone: '(83) 98182-9881',
    },
  });

  const doadoraMaria = await prisma.doador.upsert({
    where: { email: 'maria.albuquerque@email.com' },
    update: {},
    create: {
      coreUsuarioId: 'core-user-002',
      nome: 'Maria Albuquerque',
      email: 'maria.albuquerque@email.com',
      telefone: '(83) 99876-5432',
    },
  });

  console.log('Doadores injetados:', {
    joao: doadorJoao.nome,
    maria: doadoraMaria.nome,
  });

  // 2. Doações Financeiras
  const doacaoPix = await prisma.doacaoFinanceira.create({
    data: {
      doadorId: doadorJoao.id,
      valor: 150.0,
      formaPagamento: 'PIX',
      status: 'PAGO',
      recorrente: true,
      descricao: 'Apoio mensal para cestas básicas',
      codigoPix: '00020126580014BR.GOV.BCB.PIX0136exemplo-chave-pix520400005303986',
      qrCode: 'data:image/png;base64,exemplo_qr_code',
      pixExpiraEm: new Date(Date.now() + 24 * 60 * 60 * 1000),
      dataPagamento: new Date(),
    },
  });

  await prisma.doacaoFinanceira.create({
    data: {
      doadorId: doadoraMaria.id,
      valor: 300.0,
      formaPagamento: 'CARTAO',
      status: 'PENDENTE',
      descricao: 'Doação para campanha de inverno',
    },
  });

  console.log('Doações financeiras injetadas com sucesso.');

  // 3. Doações de Itens
  const doacaoCestas = await prisma.doacaoItem.create({
    data: {
      doadorId: doadoraMaria.id,
      descricao: 'Cestas básicas completas',
      quantidade: 5,
      precisaTransporte: true,
      endereco: 'Rua das Trincheiras, 350 - Centro, João Pessoa/PB',
      status: 'PENDENTE',
    },
  });

  await prisma.doacaoItem.create({
    data: {
      doadorId: doadorJoao.id,
      descricao: 'Agasalhos e cobertores',
      quantidade: 10,
      precisaTransporte: false,
      status: 'RECEBIDO',
      dataRecebimento: new Date(),
    },
  });

  console.log('Doações de itens injetadas com sucesso.');

  // 4. Mural de Doadores
  await prisma.muralDoador.create({
    data: {
      doadorId: doadorJoao.id,
      doacaoFinanceiraId: doacaoPix.id,
      dataDoacao: new Date(),
      visivel: true,
    },
  });

  await prisma.muralDoador.create({
    data: {
      doadorId: doadoraMaria.id,
      doacaoItemId: doacaoCestas.id,
      dataDoacao: new Date(),
      visivel: true,
    },
  });

  console.log('Mural de doadores injetado com sucesso.');
  console.log('Seed concluído com sucesso!');
}

main()
  .catch((e) => {
    console.error('Erro durante o seed do Prisma:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });