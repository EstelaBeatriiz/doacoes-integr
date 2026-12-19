export interface MuralDoador {
  id: number;
  doadorId: number;
  doacaoFinanceiraId?: number;
  doacaoItemId?: number;
  dataDoacao: Date;
  visivel: boolean;
  criadoEm: Date;
}

export type CriarMuralDoadorDTO = Omit<MuralDoador, 'id' | 'criadoEm'>;
export type AtualizarMuralDoadorDTO = Partial<CriarMuralDoadorDTO>;