import type { MuralBrick } from '@/domain/entities/mural-brick';
import type { MuralRepository } from '@/domain/repositories/mural-repository';

export class InMemoryMuralRepository implements MuralRepository {
  private readonly bricks: MuralBrick[];

  constructor(initialBricks: readonly MuralBrick[] = []) {
    this.bricks = [...initialBricks];
  }

  async findAll(): Promise<MuralBrick[]> {
    return [...this.bricks];
  }

  async add(brick: MuralBrick): Promise<void> {
    this.bricks.push(brick);
  }
}
