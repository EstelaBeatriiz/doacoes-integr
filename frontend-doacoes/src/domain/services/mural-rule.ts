export const MURAL_MIN_AMOUNT = 100;

/** Só doações recorrentes a partir de R$ 100 podem ir para o mural. */
export function isMuralEligible(amount: number, recurring: boolean): boolean {
  return recurring && amount >= MURAL_MIN_AMOUNT;
}
