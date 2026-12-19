import type { MuralBrick } from '@/domain/entities/mural-brick';
import { MuralBrickCard } from './mural-brick-card';

const WIDE_BRICK_POSITIONS: readonly number[] = [0, 5];

interface MuralSectionProps {
  bricks: readonly MuralBrick[];
  onReserveBrick: () => void;
}

export function MuralSection({ bricks, onReserveBrick }: MuralSectionProps) {
  return (
    <section id="mural" className="mural-section">
      <div className="container">
        <div className="mural-header">
          <h2 className="section-title-navy">Nosso mural</h2>
          <p className="mural-subtitle">
            Cada tijolo representa uma pessoa que escolheu sustentar essa
            história.
          </p>
        </div>

        <div className="mural-board">
          <div className="mural-grid">
            {bricks.map((brick, index) => (
              <MuralBrickCard
                key={brick.id}
                brick={brick}
                wide={WIDE_BRICK_POSITIONS.includes(index)}
              />
            ))}

            <button className="mural-brick reserve-slot" onClick={onReserveBrick}>
              <span className="plus-icon">+</span>
              <span className="reserve-text">Reserve seu tijolo</span>
            </button>
          </div>
        </div>

        <div className="mural-cta-banner">
          <div>
            <h3>Seu nome também pode morar aqui.</h3>
            <p>Doe, deixe sua mensagem e inspire outras pessoas.</p>
          </div>
          <button className="btn-primary-green" onClick={onReserveBrick}>
            Deixar minha marca →
          </button>
        </div>
      </div>
    </section>
  );
}
