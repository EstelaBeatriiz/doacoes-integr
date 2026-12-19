import type { MuralBrick } from '@/domain/entities/mural-brick';
import { buildHeartWall } from './build-heart-wall';

interface HeartMuralProps {
  bricks: readonly MuralBrick[];
  onViewMuralClick: () => void;
}

export function HeartMural({ bricks, onViewMuralClick }: HeartMuralProps) {
  const rows = buildHeartWall(bricks);

  return (
    <div className="heart-card">
      <h3 className="heart-card-title">Mural de doadores</h3>

      <div className="heart-mask-wrapper">
        <div className="heart-masonry-wall">
          {rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className={`heart-masonry-row ${rowIndex % 2 === 1 ? 'offset' : ''}`}
            >
              {row.map((cell) =>
                cell.type === 'cta' ? (
                  <button
                    key="cta-center"
                    className="heart-brick center-cta"
                    onClick={onViewMuralClick}
                  >
                    Ver mural
                    <br />
                    completo
                  </button>
                ) : (
                  <div
                    key={cell.key}
                    className={`heart-brick ${
                      cell.brick.color === 'navy' ? 'teal' : cell.brick.color
                    }`}
                  >
                    <strong>{cell.brick.name}</strong>
                    <span>{cell.brick.message}</span>
                  </div>
                ),
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
