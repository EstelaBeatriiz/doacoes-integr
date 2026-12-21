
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
  | 'quantity'
  | 'needsTransport'
  | 'fields'
  | 'isSubmitting'
  | 'error'
  | 'selectCategory'
  | 'selectVolume'
  | 'selectDeliveryMethod'
  | 'setQuantity'
  | 'setNeedsTransport'
  | 'updateField'
  | 'confirm'
>;

export function ItemDonationForm({
  category,
  deliveryMethod,
  volume,
  quantity,
  needsTransport,
  fields,
  isSubmitting,
  error,
  selectCategory,
  selectVolume,
  selectDeliveryMethod,
  setQuantity,
  setNeedsTransport,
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
          <label htmlFor="item-volume">Volume aproximado</label>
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

          <label htmlFor="item-details">Descreva os itens que deseja doar *</label>
          <input
            id="item-details"
            type="text"
            className="delivery-input"
            placeholder="Ex.: 3 casacos infantis e 5 kg de arroz"
            value={fields.details}
            onChange={(e) => updateField('details', e.target.value)}
            required
          />

          <label htmlFor="item-quantity">Quantidade de itens *</label>
          <input
            id="item-quantity"
            type="number"
            className="delivery-input"
            min={1}
            step={1}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            required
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
              <label htmlFor="item-address">Endereço *</label>
              <input
                id="item-address"
                type="text"
                className="delivery-input"
                placeholder="Rua, número, bairro e cidade"
                value={fields.address}
                onChange={(e) => updateField('address', e.target.value)}
                required
              />
            </div>
          )}

          <h3>Dados para combinar a entrega</h3>

          <label htmlFor="item-donor-name">Nome do doador</label>
          <input
            id="item-donor-name"
            type="text"
            className="delivery-input"
            placeholder="Seu nome"
            value={fields.donorName}
            onChange={(e) => updateField('donorName', e.target.value)}
          />

          <label htmlFor="item-delivery-person">Quem ficará responsável pela entrega? *</label>
          <input
            id="item-delivery-person"
            type="text"
            className="delivery-input"
            placeholder="Nome da pessoa responsável"
            value={fields.deliveryPerson}
            onChange={(e) => updateField('deliveryPerson', e.target.value)}
            required
          />

          <label htmlFor="item-phone">Telefone para contato *</label>
          <input
            id="item-phone"
            type="tel"
            className="delivery-input"
            placeholder="(83) 99999-9999"
            value={fields.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            required
          />

          <div className="form-row-2">
            <div>
              <label htmlFor="item-date">Data disponível *</label>
              <input
                id="item-date"
                type="date"
                className="delivery-input"
                value={fields.availableDate}
                onChange={(e) => updateField('availableDate', e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="item-time">Horário disponível *</label>
              <input
                id="item-time"
                type="time"
                className="delivery-input"
                value={fields.availableTime}
                onChange={(e) => updateField('availableTime', e.target.value)}
                required
              />
            </div>
          </div>

          <label className="transport-option">
            <input
              type="checkbox"
              checked={needsTransport}
              onChange={(e) => setNeedsTransport(e.target.checked)}
            />
            Preciso de transporte/coleta para levar a doação.
          </label>

          {error && (
            <p role="alert" className="form-error">
              {error}
            </p>
          )}

          <div className="delivery-footer-row">
            <span className="privacy-note">
              Seus dados serão usados para organizar o recebimento da doação.
            </span>
            <button
              type="submit"
              className="btn-primary-green"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Enviando...' : 'Confirmar doação →'}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
