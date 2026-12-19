import type { MuralBrick } from '@/domain/entities/mural-brick';

export interface MuralReader {
  findAll(): Promise<MuralBrick[]>;
}

export interface MuralWriter {
  add(brick: MuralBrick): Promise<void>;
}

export interface MuralRepository extends MuralReader, MuralWriter {}
