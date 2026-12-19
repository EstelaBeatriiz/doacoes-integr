import type { MuralBrick } from '@/domain/entities/mural-brick';
import type { MuralReader } from '@/domain/repositories/mural-repository';

export class GetMuralBricks {
  private readonly mural: MuralReader;

  constructor(mural: MuralReader) {
    this.mural = mural;
  }

  execute(): Promise<MuralBrick[]> {
    return this.mural.findAll();
  }
}
