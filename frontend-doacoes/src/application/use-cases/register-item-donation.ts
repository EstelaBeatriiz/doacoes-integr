import type { ItemDonation } from '@/domain/entities/item-donation';
import type { ItemDonationRepository } from '@/domain/repositories/item-donation-repository';

export class RegisterItemDonation {
  private readonly donations: ItemDonationRepository;

  constructor(donations: ItemDonationRepository) {
    this.donations = donations;
  }

  execute(donation: ItemDonation): Promise<void> {
    return this.donations.save(donation);
  }
}
