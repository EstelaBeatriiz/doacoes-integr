import { describe, expect, it } from 'vitest';
import type { MoneyDonation } from '@/domain/entities/money-donation';
import { isMuralEligible } from '@/domain/services/mural-rule';
import { RegisterMoneyDonation } from './register-money-donation';

const base: MoneyDonation = {
  amount: 100, donorName: ' Ana ', donorEmail: '', message: 'Força!',
  paymentMethod: 'Pix', showOnMural: true, recurring: true,
};

async function saved(input: MoneyDonation) {
  let result: MoneyDonation | undefined;
  await new RegisterMoneyDonation({ save: async (d) => { result = d; return null; } }).execute(input);
  return result!;
}

describe('regra do mural', () => {
  it('exige recorrência e no mínimo R$ 100', () => {
    expect(isMuralEligible(100, true)).toBe(true);
    expect(isMuralEligible(99.99, true)).toBe(false);
    expect(isMuralEligible(500, false)).toBe(false);
  });

  it('retira do mural a doação que não se qualifica', async () => {
    expect((await saved(base)).showOnMural).toBe(true);
    expect((await saved({ ...base, amount: 50 })).showOnMural).toBe(false);
    expect((await saved({ ...base, recurring: false })).showOnMural).toBe(false);
  });

  it('exige descrição', async () => {
    await expect(saved({ ...base, message: '  ' })).rejects.toThrow('obrigatória');
  });
});
