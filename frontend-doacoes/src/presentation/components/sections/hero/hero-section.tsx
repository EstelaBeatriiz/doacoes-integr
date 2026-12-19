import type { MuralBrick } from '@/domain/entities/mural-brick';
import { HeartMural } from './heart-mural';

interface HeroSectionProps {
  bricks: readonly MuralBrick[];
  onDonateClick: () => void;
  onVolunteerClick: () => void;
  onViewMuralClick: () => void;
}

export function HeroSection({
  bricks,
  onDonateClick,
  onVolunteerClick,
  onViewMuralClick,
}: HeroSectionProps) {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-bg-diagonal" />

      <div className="hero-container">
        <div className="hero-left">
          <div className="badge-pill">
            <span>♥</span> MURAL SOLIDÁRIO
          </div>

          <h1 className="hero-title">
            <span className="text-green">Se junte ao nosso</span>
            <br />
            <span className="text-navy">mural solidário.</span>
          </h1>

          <p className="hero-subtitle">
            Escolha um valor, deixe seu nome, e transforme sua doação em um
            tijolo desta grande corrente de cuidado.
          </p>

          <div className="hero-actions">
            <button className="btn-primary-green" onClick={onDonateClick}>
              Quero doar →
            </button>
            <button className="btn-outline" onClick={onVolunteerClick}>
              Quero ser voluntário →
            </button>
          </div>

          <div className="hero-divider" />

          <div className="hero-avatars-row">
            <div className="avatar-stack">
              <span className="avatar teal">AP</span>
              <span className="avatar green">JP</span>
              <span className="avatar teal">MR</span>
              <span className="avatar green">EB</span>
            </div>
            <div className="avatar-text">
              <strong>Pessoas reais</strong>
              <span>construindo essa história.</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <HeartMural bricks={bricks} onViewMuralClick={onViewMuralClick} />
        </div>
      </div>
    </section>
  );
}
