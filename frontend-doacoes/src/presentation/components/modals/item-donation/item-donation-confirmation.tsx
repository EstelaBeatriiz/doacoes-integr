
import type { ItemDonationFlow } from '@/presentation/hooks/use-item-donation-flow';

type ItemDonationConfirmationProps = Pick<
  ItemDonationFlow,
  'category' | 'deliveryMethod' | 'volume' | 'quantity' | 'receiptDonorName'
> & { onClose: () => void };

export function ItemDonationConfirmation({
  category,
  deliveryMethod,
  volume,
  quantity,
  receiptDonorName,
  onClose,
}: ItemDonationConfirmationProps) {
  return (
    <div className="delivery-confirmed-view">
      <div className="delivery-gray-panel">
        <div className="summary-white-card">
          <div className="success-circle">✓</div>
          <h3>Obrigado pelo seu gesto!</h3>
          <p>
            Sua intenção de doação foi registrada com sucesso.
            <br />
            Nossa casa entrará em contato em breve.
          </p>

          <div className="summary-receipt">
            <div className="receipt-row">
              <span>Doador:</span>
              <strong>{receiptDonorName}</strong>
            </div>
            <div className="receipt-row">
              <span>Categoria:</span>
              <strong>{category.label}</strong>
            </div>
            <div className="receipt-row">
              <span>Volume:</span>
              <strong>{volume}</strong>
            </div>
            <div className="receipt-row">
              <span>Quantidade:</span>
              <strong>{quantity}</strong>
            </div>
            <div className="receipt-row">
              <span>Modalidade:</span>
              <strong>{deliveryMethod.label}</strong>
            </div>
          </div>
        </div>
      </div>

      <button
        className="btn-modal-full-green"
        style={{ marginTop: '20px' }}
        onClick={onClose}
      >
        Voltar ao início
      </button>
    </div>
  );
}
