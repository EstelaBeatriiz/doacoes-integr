'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Dependencies } from '@/application/dependencies';
import type { MuralBrick } from '@/domain/entities/mural-brick';
import { createDependencies } from '@/infrastructure/container';

const DependenciesContext = createContext<Dependencies | null>(null);

interface DependenciesProviderProps {
  initialBricks: readonly MuralBrick[];
  children: ReactNode;
}

/** Composition root do lado do cliente: único ponto da UI que toca a infraestrutura. */
export function DependenciesProvider({
  initialBricks,
  children,
}: DependenciesProviderProps) {
  const [dependencies] = useState(() => createDependencies(initialBricks));

  return (
    <DependenciesContext.Provider value={dependencies}>
      {children}
    </DependenciesContext.Provider>
  );
}

export function useDependencies(): Dependencies {
  const dependencies = useContext(DependenciesContext);
  if (!dependencies) {
    throw new Error('useDependencies deve ser usado dentro de <DependenciesProvider>.');
  }
  return dependencies;
}
