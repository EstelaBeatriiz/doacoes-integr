import type { ItemDonation } from '@/domain/entities/item-donation';

export interface ItemDonationRepository {
  save(donation: ItemDonation): Promise<void>;
}
