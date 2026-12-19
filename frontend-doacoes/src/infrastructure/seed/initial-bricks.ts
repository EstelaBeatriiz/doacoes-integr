import type { MuralBrick } from '@/domain/entities/mural-brick';

export const INITIAL_BRICKS: readonly MuralBrick[] = [
  { id: '1', name: 'Marina A.', message: 'Toda criança merece um lugar seguro para sonhar.', amount: 150, color: 'navy' },
  { id: '2', name: 'João e Rita', message: 'Com carinho, para que essa casa continue acolhendo.', amount: 250, color: 'green' },
  { id: '3', name: 'Anônimo', message: 'Um pequeno gesto pode abrir grandes caminhos.', amount: 50, color: 'navy' },
  { id: '4', name: 'Clara M.', message: 'Que nunca faltem afeto, cuidado e oportunidades.', amount: 50, color: 'teal' },
  { id: '5', name: 'Pedro L.', message: 'Obrigado por transformarem tantas histórias.', amount: 80, color: 'green' },
  { id: '6', name: 'Família Souza', message: 'Juntos, a gente constrói um futuro mais bonito.', amount: 300, color: 'navy' },
];
