import { useCallback, useState } from 'react';
import type { MuralBrick } from '@/domain/entities/mural-brick';

export function useMural(initialBricks: readonly MuralBrick[]) {
  const [bricks, setBricks] = useState<MuralBrick[]>([...initialBricks]);

  const appendBrick = useCallback((brick: MuralBrick) => {
    setBricks((current) => [...current, brick]);
  }, []);

  return { bricks, appendBrick };
}
