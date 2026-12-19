import type { DeliveryMethod, ItemCategory } from '@/domain/entities/item-donation';

export interface ItemCategoryConfig {
  id: ItemCategory;
  icon: string;
  label: string;
  sublabel: string;
  priorityTitle: string;
  priorityNote: string;
  priorities: readonly string[];
}

export const ITEM_CATEGORIES: readonly ItemCategoryConfig[] = [
  {
    id: 'roupas',
    icon: '👕',
    label: 'Roupas e Calçados',
    sublabel: 'Roupas, agasalhos e tênis',
    priorityTitle: 'PRIORIDADES EM ROUPAS E CALÇADOS',
    priorityNote: '*Peças limpas e bom estado de uso',
    priorities: ['Agasalhos', 'Moletons', 'Tênis infantil', 'Mochilas'],
  },
  {
    id: 'alimentos',
    icon: '🧺',
    label: 'Alimentos',
    sublabel: 'Cestas básicas, leite e grãos',
    priorityTitle: 'PRIORIDADES EM ALIMENTOS',
    priorityNote: '*Dentro do prazo de validade',
    priorities: ['Arroz e Feijão', 'Leite em pó', 'Óleo', 'Cesta básica'],
  },
  {
    id: 'materiais',
    icon: '📓',
    label: 'Materiais',
    sublabel: 'cadernos, lápis e borracha',
    priorityTitle: 'PRIORIDADES EM MATERIAIS',
    priorityNote: '*Novos ou em ótimo estado',
    priorities: ['Cadernos', 'Lápis de cor', 'Mochilas', 'Papel A4'],
  },
];

export interface DeliveryMethodConfig {
  id: DeliveryMethod;
  icon: string;
  label: string;
  description?: string;
  /** Quando verdadeiro, o formulário pede endereço, nome e telefone. */
  collectsContactData: boolean;
}

export const DELIVERY_METHODS: readonly DeliveryMethodConfig[] = [
  { id: 'escola', icon: '📍', label: 'Entregar na escola', collectsContactData: false },
  { id: 'caixa_postal', icon: '📮', label: 'Caixa postal', description: 'Enviado pelos correios', collectsContactData: true },
];

export const ITEM_VOLUMES: readonly string[] = [
  '1 sacola / até 5kg',
  '2 a 3 sacola / até 5kg',
  '1 caixa / Cesta',
  'Grande volume',
];

export const DEFAULT_ITEM_CATEGORY: ItemCategory = 'roupas';
export const DEFAULT_DELIVERY_METHOD: DeliveryMethod = 'caixa_postal';

export function getItemCategory(id: ItemCategory): ItemCategoryConfig {
  const category = ITEM_CATEGORIES.find((item) => item.id === id);
  if (!category) throw new Error(`Categoria desconhecida: ${id}`);
  return category;
}

export function getDeliveryMethod(id: DeliveryMethod): DeliveryMethodConfig {
  const method = DELIVERY_METHODS.find((item) => item.id === id);
  if (!method) throw new Error(`Forma de entrega desconhecida: ${id}`);
  return method;
}
