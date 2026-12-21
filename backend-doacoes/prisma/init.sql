-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "doadores" (
    "id" SERIAL NOT NULL,
    "core_usuario_id" TEXT,
    "nome" TEXT NOT NULL,
    "email" TEXT,
    "telefone" TEXT,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "doadores_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "doacoes_financeiras" (
    "id" SERIAL NOT NULL,
    "doador_id" INTEGER NOT NULL,
    "valor" DECIMAL(10,2) NOT NULL,
    "forma_pagamento" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "descricao" TEXT,
    "recorrente" BOOLEAN NOT NULL DEFAULT false,
    "codigo_pix" TEXT,
    "qr_code" TEXT,
    "pix_expira_em" TIMESTAMP(3),
    "data_pagamento" TIMESTAMP(3),
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "doacoes_financeiras_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "doacoes_itens" (
    "id" SERIAL NOT NULL,
    "doador_id" INTEGER NOT NULL,
    "descricao" TEXT NOT NULL,
    "quantidade" INTEGER NOT NULL,
    "precisa_transporte" BOOLEAN NOT NULL DEFAULT false,
    "endereco" TEXT,
    "responsavel_entrega" TEXT,
    "data_disponibilidade" TEXT,
    "horario_disponibilidade" TEXT,
    "status" TEXT NOT NULL,
    "data_recebimento" TIMESTAMP(3),
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "doacoes_itens_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mural_doadores" (
    "id" SERIAL NOT NULL,
    "doador_id" INTEGER NOT NULL,
    "doacao_financeira_id" INTEGER,
    "doacao_item_id" INTEGER,
    "data_doacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "visivel" BOOLEAN NOT NULL DEFAULT true,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "mural_doadores_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "voluntarios" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telefone" TEXT,
    "interesse" TEXT,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "voluntarios_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "uq_doadores_email" ON "doadores"("email");

-- CreateIndex
CREATE INDEX "voluntarios_email_idx" ON "voluntarios"("email");

-- AddForeignKey
ALTER TABLE "doacoes_financeiras" ADD CONSTRAINT "doacoes_financeiras_doador_id_fkey" FOREIGN KEY ("doador_id") REFERENCES "doadores"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "doacoes_itens" ADD CONSTRAINT "doacoes_itens_doador_id_fkey" FOREIGN KEY ("doador_id") REFERENCES "doadores"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mural_doadores" ADD CONSTRAINT "mural_doadores_doador_id_fkey" FOREIGN KEY ("doador_id") REFERENCES "doadores"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mural_doadores" ADD CONSTRAINT "mural_doadores_doacao_financeira_id_fkey" FOREIGN KEY ("doacao_financeira_id") REFERENCES "doacoes_financeiras"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mural_doadores" ADD CONSTRAINT "mural_doadores_doacao_item_id_fkey" FOREIGN KEY ("doacao_item_id") REFERENCES "doacoes_itens"("id") ON DELETE SET NULL ON UPDATE CASCADE;


CREATE TABLE "administradores" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha_hash" TEXT NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "administradores_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "administradores_email_key" ON "administradores"("email");
