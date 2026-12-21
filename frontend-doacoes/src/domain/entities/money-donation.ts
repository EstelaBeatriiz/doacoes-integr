export type PaymentMethod = 'Pix' | 'Cartão' | 'Boleto';

export interface MoneyDonation {
  amount: number;
  donorName: string;
  donorEmail: string;
  message: string;
  paymentMethod: PaymentMethod;
  showOnMural: boolean;
  recurring: boolean;
}

export interface PixCharge {
  copiaECola: string;
  qrCode: string;
}
