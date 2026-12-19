import { describe, expect, it } from 'vitest';
import { resolveDonationAmount } from './donation-amount';

describe('resolveDonationAmount', () => {
  it('usa o valor selecionado quando não há valor customizado', () => {
    expect(resolveDonationAmount(50, '')).toBe(50);
  });

  it('usa o valor customizado quando válido', () => {
    expect(resolveDonationAmount(50, '120')).toBe(120);
  });

  it('volta ao valor selecionado quando o customizado é inválido', () => {
    expect(resolveDonationAmount(50, 'abc')).toBe(50);
    expect(resolveDonationAmount(50, '0')).toBe(50);
  });
});
