export type ItemCategory = 'roupas' | 'alimentos' | 'materiais';
export type DeliveryMethod = 'escola' | 'caixa_postal';

export interface ItemDonation {
  category: ItemCategory;
  volume: string;
  details: string;
  deliveryMethod: DeliveryMethod;
  address?: string;
  donorName?: string;
  phone?: string;
}
