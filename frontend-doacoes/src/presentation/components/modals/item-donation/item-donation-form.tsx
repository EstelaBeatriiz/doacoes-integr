import type { FormEvent } from 'react';
import {
  DELIVERY_METHODS,
  ITEM_CATEGORIES,
  ITEM_VOLUMES,
} from '@/presentation/config/item-donation';
import type { ItemDonationFlow } from '@/presentation/hooks/use-item-donation-flow';

type ItemDonationFormProps = Pick<
  ItemDonationFlow,
  | 'category'
  | 'deliveryMethod'
  | 'volume'
  | 'fields'
  | 'isSubmitting'
  | 'error'
  | 'selectCategory'
  | 'selectVolume'
  | 'selectDeliveryMethod'
  | 'updateField'
  | 'confirm'
>;

export function ItemDonationForm({
  category,
  deliveryMethod,
  volume,
  fields,
  isSubmitting,
  error,
  selectCategory,
  selectVolume,
  selectDeliveryMethod,
  updateField,
  confirm,
}: ItemDonationFormProps) {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void confirm();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="delivery-header">
        <h2>Doar traz esperança</h2>
        <p>
          Cada doação fortalece o dia a dia dos nossos alunos. Escolha como
          deseja contribuir de forma simples e rápida.
        </p>
      </div>

      <div className="delivery-gray-panel">
        <div className="category-cards-row">
          {ITEM_CATEGORIES.map((item) => (
            <button
              type="button"
              key={item.id}
              className={`cat-card ${category.id === item.id ? 'active' : ''}`}
              onClick={() => selectCategory(item.id)}
            >
              <span className="cat-icon">{item.icon}</span>
              <strong>{item.label}</strong>
              <span>{item.sublabel}</span>
            </button>
          ))}
        </div>

        <div className="priority-box">
          <div className="priority-top">
            <strong>{category.priorityTitle}</strong>
            <span>{category.priorityNote}</span>
          </div>
          <div className="priority-tags">
            {category.priorities.map((priority) => (
              <span key={priority} className="priority-tag">
                {priority}
              </span>
            ))}
          </div>
        </div>

        <div className="delivery-white-card">
          <div className="volume-row">
            {ITEM_VOLUMES.map((option) => (
              <button
                type="button"
                key={option}
                className={`vol-pill ${volume === option ? 'active' : ''}`}
                onClick={() => selectVolume(option)}
              >
                {option}
              </button>
            ))}
          </div>

          <input
            type="text"
            className="delivery-input"
            placeholder="Opcional: Descreve brevemente os itens (ex: 3 casacos infantis e 5kg de arroz)"
            value={fields.details}
            onChange={(e) => updateField('details', e.target.value)}
          />

          <div className="delivery-method-row">
            {DELIVERY_METHODS.map((method) => (
              <button
                type="button"
                key={method.id}
                className={`delivery-option ${
                  deliveryMethod.id === method.id ? 'active' : ''
                }`}
                onClick={() => selectDeliveryMethod(method.id)}
              >
                <span className="opt-icon">{method.icon}</span>
                <div>
                  <strong>{method.label}</strong>
                  {method.description && <span>{method.description}</span>}
                </div>
              </button>
            ))}
          </div>

          {deliveryMethod.collectsContactData && (
            <div className="postal-extra-fields">
              <input
                type="text"
                className="delivery-input"
                placeholder="Ex: Rua Maciel Pinheiro, 420 - Centro"
                value={fields.address}
                onChange={(e) => updateField('address', e.target.value)}
                required
              />
              <div className="form-row-2">
                <input
                  type="text"
                  className="delivery-input"
                  placeholder="Seu nome"
                  value={fields.donorName}
                  onChange={(e) => updateField('donorName', e.target.value)}
                  required
                />
                <input
                  type="tel"
                  className="delivery-input"
                  placeholder="(83) 99999-9999"
                  value={fields.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          {error && <p role="alert" className="form-error">{error}</p>}
        <div className="delivery-footer-row">
            <span className="privacy-note">
              Seus dados são usados para organizar o recebimento.
            </span>
            <button
              type="submit"
              className="btn-primary-green"
              disabled={isSubmitting}
            >
              Confirmar doação →
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
