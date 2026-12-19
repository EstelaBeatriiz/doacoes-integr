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
  phone: string;
}

const ANONYMOUS_LABEL = 'Anônimo';

export function useItemDonationFlow() {
  const { registerItemDonation } = useDependencies();

  const [step, setStep] = useState<ItemDonationStep>('form');
  const [categoryId, setCategoryId] = useState<ItemCategory>(DEFAULT_ITEM_CATEGORY);
  const [volume, setVolume] = useState<string>(ITEM_VOLUMES[0]);
  const [deliveryMethodId, setDeliveryMethodId] = useState<DeliveryMethod>(DEFAULT_DELIVERY_METHOD);
  const [fields, setFields] = useState<ItemDonorFields>({
    details: '',
    address: '',
    donorName: '',
    phone: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const category = getItemCategory(categoryId);
  const deliveryMethod = getDeliveryMethod(deliveryMethodId);
  const receiptDonorName =
    deliveryMethod.collectsContactData && fields.donorName.trim()
      ? fields.donorName
      : ANONYMOUS_LABEL;

  const updateField = (field: keyof ItemDonorFields, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
  };

  const confirm = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError('');
    try {
      await registerItemDonation.execute({
        category: categoryId,
        volume,
        details: fields.details,
        deliveryMethod: deliveryMethodId,
        ...(deliveryMethod.collectsContactData && {
          address: fields.address,
          donorName: fields.donorName,
          phone: fields.phone,
        }),
      });
      setStep('confirmed');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Não foi possível registrar a doação.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    step,
    category,
    deliveryMethod,
    volume,
    fields,
    receiptDonorName,
    isSubmitting,
    error,
    selectCategory: setCategoryId,
    selectVolume: setVolume,
    selectDeliveryMethod: setDeliveryMethodId,
    updateField,
    confirm,
  };
}

export type ItemDonationFlow = ReturnType<typeof useItemDonationFlow>;
