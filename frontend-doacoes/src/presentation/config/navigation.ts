export type SectionId = 'inicio' | 'como-doar' | 'mural' | 'participe';

export interface NavItem {
  id: SectionId;
  label: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'como-doar', label: 'Como doar' },
  { id: 'mural', label: 'Mural' },
  { id: 'participe', label: 'Participe' },
];
