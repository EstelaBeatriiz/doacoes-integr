export interface CreateMuralDoadorDTO {
  doadorId: number;
  doacaoFinanceiraId?: number;
  doacaoItemId?: number;
  dataDoacao?: Date | string;
  visivel?: boolean;
}

export interface UpdateMuralDoadorDTO {
  doacaoFinanceiraId?: number;
  doacaoItemId?: number;
  dataDoacao?: Date | string;
  visivel?: boolean;
}