import { useMoneyDonationFlow } from '@/presentation/hooks/use-money-donation-flow';
import { ModalShell } from '../modal-shell';
import { MoneyDonationForm } from './money-donation-form';
import { MoneyDonationSuccessStep } from './money-donation-success-step';
import { MoneyPaymentStep } from './money-payment-step';

interface MoneyDonationModalProps {
  initialAmount: number;
  onClose: () => void;
}

/** Monte este componente somente quando o modal estiver aberto: cada abertura começa do zero. */
export function MoneyDonationModal({
  initialAmount,
  onClose,
}: MoneyDonationModalProps) {
  const flow = useMoneyDonationFlow({ initialAmount });

  return (
    <ModalShell onClose={onClose}>
      {flow.step !== 'success' && (
        <button className="modal-close-btn" onClick={onClose} aria-label="Fechar">
          ✕
        </button>
      )}

      {flow.step === 'form' && <MoneyDonationForm {...flow} />}

      {flow.step === 'payment' && (
        <MoneyPaymentStep
          amount={flow.finalAmount}
          pix={flow.pix}
          isSubmitting={flow.isSubmitting}
          error={flow.error}
          onGenerate={flow.confirmPayment}
          onFinish={flow.finish}
        />
      )}

      {flow.step === 'success' && <MoneyDonationSuccessStep onClose={onClose} />}
    </ModalShell>
  );
}
