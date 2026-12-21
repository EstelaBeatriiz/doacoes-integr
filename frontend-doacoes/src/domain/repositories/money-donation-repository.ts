import type { MoneyDonation, PixCharge } from '@/domain/entities/money-donation';

export interface MoneyDonationRepository {
  save(donation: MoneyDonation): Promise<PixCharge | null>;
}
