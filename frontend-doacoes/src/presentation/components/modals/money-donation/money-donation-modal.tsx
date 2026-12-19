import type { MuralBrick } from '@/domain/entities/mural-brick';
import { useMoneyDonationFlow } from '@/presentation/hooks/use-money-donation-flow';
import { ModalShell } from '../modal-shell';
import { MoneyDonationForm } from './money-donation-form';
import { MoneyDonationSuccessStep } from './money-donation-success-step';
import { MoneyPaymentStep } from './money-payment-step';

interface MoneyDonationModalProps {
  initialAmount: number;
  onClose: () => void;
  onBrickCreated: (brick: MuralBrick) => void;
}

/** Monte este componente somente quando o modal estiver aberto: cada abertura começa do zero. */
export function MoneyDonationModal({
  initialAmount,
  onClose,
  onBrickCreated,
}: MoneyDonationModalProps) {
  const flow = useMoneyDonationFlow({ initialAmount, onBrickCreated });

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
          paymentMethod={flow.paymentMethod}
          amount={flow.finalAmount}
          isSubmitting={flow.isSubmitting}
          error={flow.error}
          onPaid={flow.confirmPayment}
        />
      )}

      {flow.step === 'success' && <MoneyDonationSuccessStep onClose={onClose} />}
    </ModalShell>
  );
}
