import type { ItemDonation } from '@/domain/entities/item-donation';
import type { MoneyDonation } from '@/domain/entities/money-donation';
import type { Volunteer } from '@/domain/entities/volunteer';
import type { ItemDonationRepository } from '@/domain/repositories/item-donation-repository';
import type { MoneyDonationRepository } from '@/domain/repositories/money-donation-repository';
import type { VolunteerRepository } from '@/domain/repositories/volunteer-repository';

abstract class InMemorySaveRepository<T> {
  protected readonly items: T[] = [];

  async save(item: T): Promise<void> {
    this.items.push(item);
  }
}

export class InMemoryMoneyDonationRepository implements MoneyDonationRepository {
  async save(_donation: MoneyDonation) {
    return null;
  }
}

export class InMemoryItemDonationRepository
  extends InMemorySaveRepository<ItemDonation>
  implements ItemDonationRepository {}

export class InMemoryVolunteerRepository
  extends InMemorySaveRepository<Volunteer>
  implements VolunteerRepository {}
