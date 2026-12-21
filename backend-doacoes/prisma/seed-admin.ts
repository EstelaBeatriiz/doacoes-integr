
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  const nome = process.env.ADMIN_NOME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const senha = process.env.ADMIN_SENHA;

  if (!nome || !email || !senha) {
    throw new Error('Configure ADMIN_NOME, ADMIN_EMAIL e ADMIN_SENHA no .env.');
  }

  if (senha.length < 12) {
    throw new Error('A senha do administrador deve ter pelo menos 12 caracteres.');
  }

  const existente = await prisma.administrador.findUnique({
    where: { email },
  });

  if (existente) {
    console.log('Este administrador já está cadastrado.');
    return;
  }

  const senhaHash = await bcrypt.hash(senha, 12);

  await prisma.administrador.create({
    data: {
      nome,
      email,
      senhaHash,
    },
  });

  console.log('Administrador cadastrado com sucesso.');
}

main()
  .catch((error) => {
    console.error('Erro ao cadastrar administrador:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
