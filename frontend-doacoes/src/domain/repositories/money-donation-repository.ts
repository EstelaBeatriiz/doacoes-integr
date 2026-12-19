import type { MoneyDonation } from '@/domain/entities/money-donation';

export interface MoneyDonationRepository {
  save(donation: MoneyDonation): Promise<void>;
}
