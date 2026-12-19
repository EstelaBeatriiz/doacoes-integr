import { describe, expect, it } from 'vitest';
import type { MoneyDonation } from '@/domain/entities/money-donation';
import { RotatingBrickColorPicker } from '@/domain/services/brick-color-picker';
import { InMemoryMuralRepository } from '@/infrastructure/repositories/in-memory-mural-repository';
import { InMemoryMoneyDonationRepository } from '@/infrastructure/repositories/in-memory-save-repository';
import { INITIAL_BRICKS } from '@/infrastructure/seed/initial-bricks';
import {
  DEFAULT_DONATION_MESSAGE,
  DEFAULT_DONOR_NAME,
  RegisterMoneyDonation,
} from './register-money-donation';

const baseDonation: MoneyDonation = {
  amount: 50,
  donorName: '  Ana  ',
  donorEmail: 'ana@exemplo.com',
  message: 'Boa sorte!',
  paymentMethod: 'Pix',
  showOnMural: true,
};

function setup() {
  const mural = new InMemoryMuralRepository(INITIAL_BRICKS);
  const useCase = new RegisterMoneyDonation(
    new InMemoryMoneyDonationRepository(),
    mural,
    new RotatingBrickColorPicker(),
    { next: () => 'fixed-id' },
  );
  return { mural, useCase };
}

describe('RegisterMoneyDonation', () => {
  it('cria um tijolo no mural quando o doador quer aparecer', async () => {
    const { mural, useCase } = setup();

    const { brick } = await useCase.execute(baseDonation);

    expect(brick).toMatchObject({ id: 'fixed-id', name: 'Ana', amount: 50 });
    expect(await mural.findAll()).toHaveLength(INITIAL_BRICKS.length + 1);
  });

  it('rotaciona a cor conforme a quantidade de tijolos existentes', async () => {
    const { useCase } = setup();

    const { brick } = await useCase.execute(baseDonation);

    // 6 tijolos existentes -> posição 6 -> 6 % 3 = 0 -> 'navy'
    expect(brick?.color).toBe('navy');
  });

  it('não altera o mural quando o doador prefere não aparecer', async () => {
    const { mural, useCase } = setup();

    const { brick } = await useCase.execute({ ...baseDonation, showOnMural: false });

    expect(brick).toBeNull();
    expect(await mural.findAll()).toHaveLength(INITIAL_BRICKS.length);
  });

  it('aplica nome e mensagem padrão quando vazios', async () => {
    const { useCase } = setup();

    const { brick } = await useCase.execute({ ...baseDonation, donorName: ' ', message: '' });

    expect(brick?.name).toBe(DEFAULT_DONOR_NAME);
    expect(brick?.message).toBe(DEFAULT_DONATION_MESSAGE);
  });
});
