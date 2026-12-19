import { DONATION_TIERS } from '@/presentation/config/money-donation';
import { PHYSICAL_DONATION_HIGHLIGHTS } from '@/presentation/config/physical-donations';

interface HowToDonateSectionProps {
  onSelectAmount: (amount: number) => void;
  onOpenDeliveryModal: () => void;
}

export function HowToDonateSection({
  onSelectAmount,
  onOpenDeliveryModal,
}: HowToDonateSectionProps) {
  return (
    <section id="como-doar" className="donate-section">
      <div className="container">
        <div className="donate-header">
          <div>
            <span className="eyebrow-green">ESCOLHA COMO AJUDAR</span>
            <h2 className="section-title-navy">Toda doação constrói.</h2>
          </div>
          <p className="donate-header-note">
            Contribua com um valor ou entregue itens essenciais
            <br />
            diretamente à casa.
          </p>
        </div>

        <div className="tiers-grid">
          {DONATION_TIERS.map((tier) => (
            <div key={tier.amount} className="tier-card">
              <div>
                <span className="tier-label">CONTRIBUIÇÃO</span>
                <p className="tier-prefix">Com</p>
                <div className="tier-amount">R$ {tier.amount}</div>
                <p className="tier-desc">{tier.description}</p>
              </div>

              <button
                className="tier-action-link"
                onClick={() => onSelectAmount(tier.amount)}
              >
                Doar este valor →
              </button>
            </div>
          ))}
        </div>

        <div className="physical-donation-bar">
          <div className="physical-items-group">
            {PHYSICAL_DONATION_HIGHLIGHTS.map((item) => (
              <div key={item.title} className="physical-item">
                <div className={`physical-icon ${item.tone}`}>{item.icon}</div>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </div>
              </div>
            ))}
          </div>

          <button className="btn-teal" onClick={onOpenDeliveryModal}>
            Combinar entrega
          </button>
        </div>
      </div>
    </section>
  );
}
