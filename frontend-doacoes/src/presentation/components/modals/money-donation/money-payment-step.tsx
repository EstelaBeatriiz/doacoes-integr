import type { PaymentMethod } from '@/domain/entities/money-donation';

interface MoneyPaymentStepProps {
  paymentMethod: PaymentMethod;
  amount: number;
  isSubmitting: boolean;
  error?: string;
  onPaid: () => void;
}

export function MoneyPaymentStep({
  paymentMethod,
  amount,
  isSubmitting,
  error,
  onPaid,
}: MoneyPaymentStepProps) {
  return (
    <div className="payment-step">
      <span className="eyebrow-green">{paymentMethod.toUpperCase()} SELECIONADO</span>

      <div className="payment-value">R$ {amount}</div>
      <p className="modal-subtitle">Sua contribuição faz a diferença!</p>

      <div className="pix-copy-box">
        <strong>Pagamento não configurado</strong>
        <span>O sistema registra sua solicitação, mas ainda não processa pagamentos.</span>
      </div>
      <p className="modal-subtitle">
        Ao continuar, sua doação será salva como pendente. Nenhum pagamento será realizado nesta etapa.
      </p>

      {error && <p role="alert" className="form-error">{error}</p>}
      <button
        className="btn-modal-full-green"
        onClick={onPaid}
        disabled={isSubmitting}
      >
        Registrar solicitação
      </button>
    </div>
  );
}
