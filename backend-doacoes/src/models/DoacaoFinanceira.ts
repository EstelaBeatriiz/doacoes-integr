export interface DoacaoFinanceira {
  id: number;
  doadorId: number;
  valor: number;
  formaPagamento: string;
  status: string;
  descricao?: string;
  recorrente?: boolean;
  codigoPix?: string;
  qrCode?: string;
  pixExpiraEm?: Date;
  dataPagamento?: Date;
  criadoEm: Date;
  atualizadoEm?: Date;
}

export type CriarDoacaoFinanceiraDTO = Omit<
  DoacaoFinanceira,
  'id' | 'criadoEm' | 'atualizadoEm'
>;
export type AtualizarDoacaoFinanceiraDTO = Partial<CriarDoacaoFinanceiraDTO>;