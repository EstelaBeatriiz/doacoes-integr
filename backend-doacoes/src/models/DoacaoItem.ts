
export interface DoacaoItem {
  id: number;
  doadorId: number;
  descricao: string;
  quantidade: number;
  precisaTransporte: boolean;
  endereco?: string;
  responsavelEntrega?: string;
  dataDisponibilidade?: string;
  horarioDisponibilidade?: string;
  status: string;
  dataRecebimento?: Date;
  criadoEm: Date;
  atualizadoEm?: Date;
}

export type CriarDoacaoItemDTO = Omit<
  DoacaoItem,
  'id' | 'criadoEm' | 'atualizadoEm'
>;

export type AtualizarDoacaoItemDTO = Partial<CriarDoacaoItemDTO>;
