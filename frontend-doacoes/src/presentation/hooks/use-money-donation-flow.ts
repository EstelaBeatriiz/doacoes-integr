import { useState } from 'react';
import type { PaymentMethod, PixCharge } from '@/domain/entities/money-donation';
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
}

export function useMoneyDonationFlow({
  initialAmount,
}: UseMoneyDonationFlowParams) {
  const { registerMoneyDonation } = useDependencies();

  const [step, setStep] = useState<MoneyDonationStep>('form');
  const [selectedAmount, setSelectedAmount] = useState(
    initialAmount || DEFAULT_DONATION_AMOUNT,
  );
  const [customAmount, setCustomAmount] = useState('');
  const [donor, setDonor] = useState<MoneyDonorFields>({ name: '', email: '', message: '' });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Pix');
  const [showOnMural, setShowOnMural] = useState(false);
  const [recurring, setRecurring] = useState(false);
  const [pix, setPix] = useState<PixCharge | null>(null);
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

  const confirmForm = () => {
    if (!donor.message.trim()) {
      setError('A descrição é obrigatória.');
      return;
    }
    setError('');
    setStep('payment');
  };
  const finish = () => setStep('success');

  const confirmPayment = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError('');
    try {
      const result = await registerMoneyDonation.execute({
        amount: finalAmount,
        donorName: donor.name,
        donorEmail: donor.email,
        message: donor.message,
        paymentMethod,
        showOnMural,
        recurring,
      });
      setPix(result.pix);
      if (!result.pix) setError('Doação registrada, mas a chave Pix ainda não foi configurada.');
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
    recurring,
    pix,
    isSubmitting,
    error,
    setCustomAmount,
    setPaymentMethod,
    setShowOnMural,
    setRecurring,
    finish,
    selectPresetAmount,
    updateDonor,
    confirmForm,
    confirmPayment,
  };
}

export type MoneyDonationFlow = ReturnType<typeof useMoneyDonationFlow>;
