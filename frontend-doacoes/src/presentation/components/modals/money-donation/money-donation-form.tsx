import type { FormEvent } from 'react';
import { PAYMENT_METHODS, PRESET_AMOUNTS } from '@/presentation/config/money-donation';
import type { MoneyDonationFlow } from '@/presentation/hooks/use-money-donation-flow';

type MoneyDonationFormProps = Pick<
  MoneyDonationFlow,
  | 'selectedAmount'
  | 'customAmount'
  | 'donor'
  | 'paymentMethod'
  | 'showOnMural'
  | 'setCustomAmount'
  | 'setPaymentMethod'
  | 'setShowOnMural'
  | 'selectPresetAmount'
  | 'updateDonor'
  | 'confirmForm'
>;

export function MoneyDonationForm({
  selectedAmount,
  customAmount,
  donor,
  paymentMethod,
  showOnMural,
  setCustomAmount,
  setPaymentMethod,
  setShowOnMural,
  selectPresetAmount,
  updateDonor,
  confirmForm,
}: MoneyDonationFormProps) {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    confirmForm();
  };

  return (
    <form onSubmit={handleSubmit}>
      <span className="eyebrow-green">FAÇA PARTE</span>
      <h2 className="modal-title">Quanto você quer doar?</h2>
      <p className="modal-subtitle">
        Toda contribuição mantém a Casa de portas abertas.
      </p>

      <div className="amount-grid">
        {PRESET_AMOUNTS.map((value) => (
          <button
            type="button"
            key={value}
            className={`amount-pill ${
              !customAmount && selectedAmount === value ? 'active' : ''
            }`}
            onClick={() => selectPresetAmount(value)}
          >
            R$ {value}
          </button>
        ))}
      </div>

      <div className="form-group">
        <label>OUTRO VALOR</label>
        <div className="currency-input">
          <span>R$</span>
          <input
            type="number"
            min="1"
            placeholder="0,00"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
          />
        </div>
      </div>

      <div className="form-row-2">
        <div className="form-group">
          <label>NOME</label>
          <input
            type="text"
            placeholder="Seu nome"
            value={donor.name}
            onChange={(e) => updateDonor('name', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>E-MAIL</label>
          <input
            type="email"
            placeholder="voce@gmail.com"
            value={donor.email}
            onChange={(e) => updateDonor('email', e.target.value)}
          />
        </div>
      </div>

      <div className="form-group">
        <label>MEIO DE PAGAMENTO</label>
        <div className="payment-methods-row">
          {PAYMENT_METHODS.map((method) => (
            <button
              type="button"
              key={method}
              className={`method-pill ${paymentMethod === method ? 'active' : ''}`}
              onClick={() => setPaymentMethod(method)}
            >
              {method}
            </button>
          ))}
        </div>
      </div>

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={showOnMural}
          onChange={(e) => setShowOnMural(e.target.checked)}
        />
        <span>Quero que minha doação e mensagem apareçam no mural.</span>
      </label>

      {showOnMural && (
        <div className="form-group" style={{ marginTop: '10px' }}>
          <input
            type="text"
            placeholder="Escreva uma mensagem curta para o mural (opcional)"
            value={donor.message}
            onChange={(e) => updateDonor('message', e.target.value)}
          />
        </div>
      )}

      <button type="submit" className="btn-modal-full-green">
        Confirmar
      </button>
    </form>
  );
}
