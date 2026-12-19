export interface CreateDoacaoFinanceiraDTO {
  doadorId: number;
  valor: number;
  formaPagamento: string;
  status: string;
  descricao?: string;
  codigoPix?: string;
  qrCode?: string;
  pixExpiraEm?: Date | string;
  dataPagamento?: Date | string;
}

export interface UpdateDoacaoFinanceiraDTO {
  valor?: number;
  formaPagamento?: string;
  status?: string;
  descricao?: string;
  codigoPix?: string;
  qrCode?: string;
  pixExpiraEm?: Date | string;
  dataPagamento?: Date | string;
}