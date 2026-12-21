import { useState } from 'react';
import type { PixCharge } from '@/domain/entities/money-donation';

interface MoneyPaymentStepProps {
  amount: number;
  pix: PixCharge | null;
  isSubmitting: boolean;
  error?: string;
  onGenerate: () => void;
  onFinish: () => void;
}

export function MoneyPaymentStep({ amount, pix, isSubmitting, error, onGenerate, onFinish }: MoneyPaymentStepProps) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="payment-step">
      <span className="eyebrow-green">PAGAMENTO VIA PIX</span>
      <div className="payment-value">R$ {amount}</div>

      {pix ? (
        <>
          <p className="modal-subtitle">Leia o QR Code no app do seu banco ou copie o código.</p>
          <img src={pix.qrCode} alt="QR Code Pix" width={240} height={240} style={{ display: 'block', margin: '0 auto' }} />
          <div className="pix-copy-box">
            <span style={{ wordBreak: 'break-all' }}>{pix.copiaECola}</span>
          </div>
          <button
            type="button"
            className="btn-modal-full-green"
            onClick={() => void navigator.clipboard.writeText(pix.copiaECola).then(() => setCopied(true))}
          >
            {copied ? 'Código copiado!' : 'Copiar código Pix'}
          </button>
          <button type="button" className="btn-modal-full-green" onClick={onFinish}>
            Já fiz o Pix
          </button>
        </>
      ) : (
        <button type="button" className="btn-modal-full-green" onClick={onGenerate} disabled={isSubmitting || Boolean(error)}>
          {isSubmitting ? 'Gerando...' : 'Gerar QR Code Pix'}
        </button>
      )}

      {error && <p role="alert" className="form-error">{error}</p>}
    </div>
  );
}
