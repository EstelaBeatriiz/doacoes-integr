import type { MuralBrick } from '@/domain/entities/mural-brick';

export type HeartWallCell =
  | { type: 'brick'; brick: MuralBrick; key: string }
  | { type: 'cta' };

export type HeartWallRow = HeartWallCell[];

const ROWS = 8;
const COLUMNS = 4;
const CTA_ROW = 3;
const CTA_COLUMN = 1;
const BRICK_SLOTS = ROWS * COLUMNS - 1; // 31 tijolos + 1 botão central

function placeholderBrick(index: number): MuralBrick {
  return {
    id: `placeholder-${index}`,
    name: 'Seja um doador',
    message: 'Faça parte dessa história!',
    color: index % 2 === 0 ? 'teal' : 'green',
  };
}

/**
 * Distribui os tijolos em 8 fileiras de 4 colunas, com o botão
 * "Ver mural completo" no centro. Doações mais recentes aparecem primeiro.
 */
export function buildHeartWall(bricks: readonly MuralBrick[]): HeartWallRow[] {
  const newestFirst = [...bricks].reverse();

  const slots = Array.from({ length: BRICK_SLOTS }, (_, index) =>
    newestFirst.length === 0
      ? placeholderBrick(index)
      : newestFirst[index % newestFirst.length],
  );

  let cursor = 0;
  return Array.from({ length: ROWS }, (_, row) =>
    Array.from({ length: COLUMNS }, (_, column): HeartWallCell => {
      if (row === CTA_ROW && column === CTA_COLUMN) return { type: 'cta' };
      const brick = slots[cursor++];
      return { type: 'brick', brick, key: `${brick.id}-${row}-${column}` };
    }),
  );
}
