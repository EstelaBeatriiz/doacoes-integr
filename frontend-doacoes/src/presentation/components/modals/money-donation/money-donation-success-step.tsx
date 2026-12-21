interface MoneyDonationSuccessStepProps {
  onClose: () => void;
}

export function MoneyDonationSuccessStep({ onClose }: MoneyDonationSuccessStepProps) {
  return (
    <div className="success-step">
      <div className="success-circle-lg">✓</div>
      <h2>Solicitação enviada!</h2>
      <p>
        Nossa equipe vai conferir o pagamento. Sua solidariedade faz a diferença!
      </p>
      <button className="btn-modal-full-green" onClick={onClose}>
        Voltar ao início
      </button>
    </div>
  );
}
