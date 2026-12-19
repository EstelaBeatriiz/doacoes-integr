import type { BrickColor } from '@/domain/entities/mural-brick';

/** Estratégia de escolha de cor: novas estratégias entram sem alterar quem as usa (OCP). */
export interface BrickColorPicker {
  pick(position: number): BrickColor;
}

export class RotatingBrickColorPicker implements BrickColorPicker {
  private readonly palette: readonly BrickColor[] = ['navy', 'green', 'teal'];

  pick(position: number): BrickColor {
    return this.palette[position % this.palette.length];
  }
}
