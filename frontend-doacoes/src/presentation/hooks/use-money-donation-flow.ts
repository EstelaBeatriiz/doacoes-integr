import { useState } from 'react';
import type { MuralBrick } from '@/domain/entities/mural-brick';
import type { PaymentMethod } from '@/domain/entities/money-donation';
import { resolveDonationAmount } from '@/domain/services/donation-amount';
import { DEFAULT_DONATION_AMOUNT } from '@/presentation/config/money-donation';
import { useDependencies } from '@/presentation/providers/dependencies-provider';

export type MoneyDonationStep = 'form' | 'payment' | 'success';

export interface MoneyDonorFields {
  name: string;
  email: string;
  message: string;
}

interface UseMoneyDonationFlowParams {
  initialAmount: number;
  onBrickCreated: (brick: MuralBrick) => void;
}

export function useMoneyDonationFlow({
  initialAmount,
  onBrickCreated,
}: UseMoneyDonationFlowParams) {
  const { registerMoneyDonation } = useDependencies();

  const [step, setStep] = useState<MoneyDonationStep>('form');
  const [selectedAmount, setSelectedAmount] = useState(
    initialAmount || DEFAULT_DONATION_AMOUNT,
  );
  const [customAmount, setCustomAmount] = useState('');
  const [donor, setDonor] = useState<MoneyDonorFields>({ name: '', email: '', message: '' });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Pix');
  const [showOnMural, setShowOnMural] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const finalAmount = resolveDonationAmount(selectedAmount, customAmount);

  const selectPresetAmount = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const updateDonor = (field: keyof MoneyDonorFields, value: string) => {
    setDonor((current) => ({ ...current, [field]: value }));
  };

  const confirmForm = () => setStep('payment');

  const confirmPayment = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError('');
    try {
      const { brick } = await registerMoneyDonation.execute({
        amount: finalAmount,
        donorName: donor.name,
        donorEmail: donor.email,
        message: donor.message,
        paymentMethod,
        showOnMural,
      });
      if (brick) onBrickCreated(brick);
      setStep('success');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Não foi possível registrar a doação.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    step,
    selectedAmount,
    customAmount,
    finalAmount,
    donor,
    paymentMethod,
    showOnMural,
    isSubmitting,
    error,
    setCustomAmount,
    setPaymentMethod,
    setShowOnMural,
    selectPresetAmount,
    updateDonor,
    confirmForm,
    confirmPayment,
  };
}

export type MoneyDonationFlow = ReturnType<typeof useMoneyDonationFlow>;
