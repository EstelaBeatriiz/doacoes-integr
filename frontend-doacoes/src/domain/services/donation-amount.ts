/**
 * Valor final da doação: o valor customizado vale quando preenchido e válido;
 * caso contrário, vale o valor pré-definido selecionado.
 */
export function resolveDonationAmount(
  selectedAmount: number,
  customAmount: string,
): number {
  if (!customAmount) return selectedAmount;
  return Number(customAmount) || selectedAmount;
}
