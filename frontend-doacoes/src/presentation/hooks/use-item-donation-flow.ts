
import { useState } from 'react';
import type { DeliveryMethod, ItemCategory } from '@/domain/entities/item-donation';
import {
  DEFAULT_DELIVERY_METHOD,
  DEFAULT_ITEM_CATEGORY,
  ITEM_VOLUMES,
  getDeliveryMethod,
  getItemCategory,
} from '@/presentation/config/item-donation';
import { useDependencies } from '@/presentation/providers/dependencies-provider';

export type ItemDonationStep = 'form' | 'confirmed';

export interface ItemDonorFields {
  details: string;
  address: string;
  donorName: string;
  deliveryPerson: string;
  phone: string;
  availableDate: string;
  availableTime: string;
}

const ANONYMOUS_LABEL = 'Anônimo';

export function useItemDonationFlow() {
  const { registerItemDonation } = useDependencies();

  const [step, setStep] = useState<ItemDonationStep>('form');
  const [categoryId, setCategoryId] = useState<ItemCategory>(DEFAULT_ITEM_CATEGORY);
  const [volume, setVolume] = useState<string>(ITEM_VOLUMES[0]);
  const [quantity, setQuantity] = useState(1);
  const [deliveryMethodId, setDeliveryMethodId] =
    useState<DeliveryMethod>(DEFAULT_DELIVERY_METHOD);
  const [needsTransport, setNeedsTransport] = useState(false);

  const [fields, setFields] = useState<ItemDonorFields>({
    details: '',
    address: '',
    donorName: '',
    deliveryPerson: '',
    phone: '',
    availableDate: '',
    availableTime: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const category = getItemCategory(categoryId);
  const deliveryMethod = getDeliveryMethod(deliveryMethodId);
  const receiptDonorName = fields.donorName.trim() || ANONYMOUS_LABEL;

  const updateField = (field: keyof ItemDonorFields, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
  };

  const confirm = async () => {
    if (isSubmitting) return;

    if (!fields.details.trim()) {
      setError('Descreva os itens que deseja doar.');
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      setError('Informe uma quantidade válida.');
      return;
    }

    if (!fields.deliveryPerson.trim()) {
      setError('Informe quem ficará responsável pela entrega.');
      return;
    }

    if (!fields.phone.trim()) {
      setError('Informe um telefone para contato.');
      return;
    }

    if (!fields.availableDate || !fields.availableTime) {
      setError('Informe a data e o horário disponíveis.');
      return;
    }

    if (deliveryMethod.collectsContactData && !fields.address.trim()) {
      setError('Informe o endereço.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      await registerItemDonation.execute({
        category: categoryId,
        volume,
        details: fields.details.trim(),
        quantity,
        deliveryMethod: deliveryMethodId,
        donorName: fields.donorName.trim() || ANONYMOUS_LABEL,
        deliveryPerson: fields.deliveryPerson.trim(),
        phone: fields.phone.trim(),
        availableDate: fields.availableDate,
        availableTime: fields.availableTime,
        needsTransport,
        ...(deliveryMethod.collectsContactData && {
          address: fields.address.trim(),
        }),
      });

      setStep('confirmed');
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Não foi possível registrar a doação.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    step,
    category,
    deliveryMethod,
    volume,
    quantity,
    needsTransport,
    fields,
    receiptDonorName,
    isSubmitting,
    error,
    selectCategory: setCategoryId,
    selectVolume: setVolume,
    selectDeliveryMethod: setDeliveryMethodId,
    setQuantity,
    setNeedsTransport,
    updateField,
    confirm,
  };
}

export type ItemDonationFlow = ReturnType<typeof useItemDonationFlow>;
