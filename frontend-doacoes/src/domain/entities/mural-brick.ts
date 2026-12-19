export type BrickColor = 'navy' | 'green' | 'teal';

export interface MuralBrick {
  id: string;
  name: string;
  message: string;
  amount?: number;
  color: BrickColor;
}
