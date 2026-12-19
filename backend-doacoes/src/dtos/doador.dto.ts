export interface CreateDoadorDTO {
  coreUsuarioId?: string;
  nome: string;
  email?: string;
  telefone?: string;
}

export interface UpdateDoadorDTO {
  coreUsuarioId?: string;
  nome?: string;
  email?: string;
  telefone?: string;
}