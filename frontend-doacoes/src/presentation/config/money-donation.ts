import type { PaymentMethod } from '@/domain/entities/money-donation';

export const DEFAULT_DONATION_AMOUNT = 30;

export const PRESET_AMOUNTS: readonly number[] = [30, 50, 100, 150, 250, 500];

export const PAYMENT_METHODS: readonly PaymentMethod[] = ['Pix', 'Cartão', 'Boleto'];

export interface DonationTier {
  amount: number;
  description: string;
}

export const DONATION_TIERS: readonly DonationTier[] = [
  { amount: 30, description: 'Ajuda a manter a alimentação e o cuidado das crianças.' },
  { amount: 80, description: 'Contribui com a educação e os materiais de aprendizagem.' },
  { amount: 150, description: 'Ajuda a manter as atividades educativas e culturais da Casa.' },
];
