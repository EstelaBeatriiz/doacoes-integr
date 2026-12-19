import { describe, expect, it } from 'vitest';
import { INITIAL_BRICKS } from '@/infrastructure/seed/initial-bricks';
import { buildHeartWall } from './build-heart-wall';

describe('buildHeartWall', () => {
  it('monta 8 fileiras de 4 colunas com o botão no centro', () => {
    const rows = buildHeartWall(INITIAL_BRICKS);

    expect(rows).toHaveLength(8);
    rows.forEach((row) => expect(row).toHaveLength(4));
    expect(rows[3][1]).toEqual({ type: 'cta' });
    expect(rows.flat().filter((cell) => cell.type === 'brick')).toHaveLength(31);
  });

  it('coloca a doação mais recente primeiro', () => {
    const [firstCell] = buildHeartWall(INITIAL_BRICKS)[0];
    expect(firstCell.type === 'brick' && firstCell.brick.id).toBe('6');
  });

  it('usa tijolos de convite quando o mural está vazio', () => {
    const [firstCell, secondCell] = buildHeartWall([])[0];
    expect(firstCell.type === 'brick' && firstCell.brick.name).toBe('Seja um doador');
    expect(secondCell.type === 'brick' && secondCell.brick.color).toBe('green');
  });
});
