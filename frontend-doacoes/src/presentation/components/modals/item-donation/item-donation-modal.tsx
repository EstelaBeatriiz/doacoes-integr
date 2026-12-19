import { useItemDonationFlow } from '@/presentation/hooks/use-item-donation-flow';
import { ModalShell } from '../modal-shell';
import { ItemDonationConfirmation } from './item-donation-confirmation';
import { ItemDonationForm } from './item-donation-form';

interface ItemDonationModalProps {
  onClose: () => void;
}

/** Monte este componente somente quando o modal estiver aberto: cada abertura começa do zero. */
export function ItemDonationModal({ onClose }: ItemDonationModalProps) {
  const flow = useItemDonationFlow();

  return (
    <ModalShell onClose={onClose} wide>
      {flow.step === 'form' ? (
        <ItemDonationForm {...flow} />
      ) : (
        <ItemDonationConfirmation {...flow} onClose={onClose} />
      )}
    </ModalShell>
  );
}
