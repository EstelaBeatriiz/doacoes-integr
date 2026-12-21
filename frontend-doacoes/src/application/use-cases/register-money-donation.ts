import type { MoneyDonation, PixCharge } from '@/domain/entities/money-donation';
import type { MoneyDonationRepository } from '@/domain/repositories/money-donation-repository';
import { isMuralEligible } from '@/domain/services/mural-rule';

export const DEFAULT_DONOR_NAME = 'Anônimo';

export class RegisterMoneyDonation {
  private readonly donations: MoneyDonationRepository;

  constructor(donations: MoneyDonationRepository) {
    this.donations = donations;
  }

  async execute(input: MoneyDonation): Promise<{ pix: PixCharge | null }> {
    const message = input.message.trim();
    if (!message) throw new Error('A descrição é obrigatória.');

    const pix = await this.donations.save({
      ...input,
      message,
      donorName: input.donorName.trim() || DEFAULT_DONOR_NAME,
      showOnMural: input.showOnMural && isMuralEligible(input.amount, input.recurring),
    });
    return { pix };
  }
}
