
export type ItemCategory = 'roupas' | 'alimentos' | 'materiais';
export type DeliveryMethod = 'escola' | 'caixa_postal';

export interface ItemDonation {
  category: ItemCategory;
  volume: string;
  details: string;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  donorName: string;
  deliveryPerson: string;
  phone: string;
  availableDate: string;
  availableTime: string;
  needsTransport: boolean;
  address?: string;
}
