import type { MuralBrick } from '@/domain/entities/mural-brick';

interface MuralBrickCardProps {
  brick: MuralBrick;
  wide: boolean;
}

export function MuralBrickCard({ brick, wide }: MuralBrickCardProps) {
  return (
    <div className={`mural-brick ${brick.color} ${wide ? 'wide' : ''}`}>
      <p className="brick-quote">&quot;{brick.message}&quot;</p>
      <div className="brick-footer">
        <span className="brick-author">{brick.name.toUpperCase()}</span>
        {brick.amount && <span className="brick-amount">R$ {brick.amount}</span>}
      </div>
    </div>
  );
}
