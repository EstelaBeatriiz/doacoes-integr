export interface CreateDoacaoItemDTO {
  doadorId: number;
  descricao: string;
  quantidade: number;
  precisaTransporte?: boolean;
  endereco?: string;
  status: string;
  dataRecebimento?: Date | string;
}

export interface UpdateDoacaoItemDTO {
  descricao?: string;
  quantidade?: number;
  precisaTransporte?: boolean;
  endereco?: string;
  status?: string;
  dataRecebimento?: Date | string;
}