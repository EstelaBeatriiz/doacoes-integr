export type PaymentMethod = 'Pix' | 'Cartão' | 'Boleto';

export interface MoneyDonation {
  amount: number;
  donorName: string;
  donorEmail: string;
  message: string;
  paymentMethod: PaymentMethod;
  showOnMural: boolean;
}
