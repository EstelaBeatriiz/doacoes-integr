import type { IdGenerator } from '@/application/ports/id-generator';
import type { MoneyDonation } from '@/domain/entities/money-donation';
import type { MuralBrick } from '@/domain/entities/mural-brick';
import type { MoneyDonationRepository } from '@/domain/repositories/money-donation-repository';
import type { MuralRepository } from '@/domain/repositories/mural-repository';
import type { BrickColorPicker } from '@/domain/services/brick-color-picker';

export const DEFAULT_DONOR_NAME = 'Anônimo';
export const DEFAULT_DONATION_MESSAGE = 'Feliz por contribuir com essa história!';

export interface RegisterMoneyDonationResult {
  /** Tijolo criado no mural, ou `null` quando o doador não quis aparecer. */
  brick: MuralBrick | null;
}

export class RegisterMoneyDonation {
  private readonly donations: MoneyDonationRepository;
  private readonly mural: MuralRepository;
  private readonly colorPicker: BrickColorPicker;
  private readonly ids: IdGenerator;

  constructor(
    donations: MoneyDonationRepository,
    mural: MuralRepository,
    colorPicker: BrickColorPicker,
    ids: IdGenerator,
  ) {
    this.donations = donations;
    this.mural = mural;
    this.colorPicker = colorPicker;
    this.ids = ids;
  }

  async execute(input: MoneyDonation): Promise<RegisterMoneyDonationResult> {
    const donation: MoneyDonation = {
      ...input,
      donorName: input.donorName.trim() || DEFAULT_DONOR_NAME,
      message: input.message.trim() || DEFAULT_DONATION_MESSAGE,
    };

    await this.donations.save(donation);

    if (!donation.showOnMural) return { brick: null };

    const existingBricks = await this.mural.findAll();
    const brick: MuralBrick = {
      id: this.ids.next(),
      name: donation.donorName,
      message: donation.message,
      amount: donation.amount,
      color: this.colorPicker.pick(existingBricks.length),
    };
    await this.mural.add(brick);

    return { brick };
  }
}
