export interface PhysicalDonationHighlight {
  icon: string;
  tone: 'yellow' | 'green';
  title: string;
  description: string;
}

export const PHYSICAL_DONATION_HIGHLIGHTS: readonly PhysicalDonationHighlight[] = [
  { icon: '🍴', tone: 'yellow', title: 'Alimentos', description: 'Não perecíveis e cestas básicas' },
  { icon: '👕', tone: 'green', title: 'Roupas e materiais', description: 'Peças em bom estado e materiais escolares' },
];
