export interface Doador {
  id: number;
  coreUsuarioId?: string;
  nome: string;
  email?: string;
  telefone?: string;
  criadoEm: Date;
  atualizadoEm?: Date;
}

export type CriarDoadorDTO = Omit<Doador, 'id' | 'criadoEm' | 'atualizadoEm'>;
export type AtualizarDoadorDTO = Partial<CriarDoadorDTO>;