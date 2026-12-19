import { useVolunteerForm } from '@/presentation/hooks/use-volunteer-form';

export function VolunteerSection() {
  const { fields, submitted, isSubmitting, error, updateField, submit, startNewRegistration } =
    useVolunteerForm();

  return (
    <section id="participe" className="volunteer-section">
      <div className="container">
        <span className="eyebrow-green">PARTICIPE</span>

        <div className="volunteer-heading">
          <h2>Faça parte dessa história com a gente.</h2>
          <p>
            Seja com o seu tempo ou com suas habilidades, você ajuda a mudar
            realidades.
          </p>
        </div>

        <div className="volunteer-card">
          <div className="volunteer-card-header">Cadastro de voluntário</div>

          {submitted ? (
            <div className="volunteer-success">
              <div className="success-circle">✓</div>
              <h4>Cadastro recebido!</h4>
              <p>

                Nossa equipe entrará em contato
                em breve.
                
              </p>
              <button className="btn-primary-green" onClick={startNewRegistration}>
                Enviar outro cadastro
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="volunteer-form">
              <div className="form-row-2">
                <div className="form-group">
                  <label>NOME COMPLETO</label>
                  <input
                    type="text"
                    placeholder="Seu nome"
                    value={fields.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>TELEFONE</label>
                  <input
                    type="tel"
                    placeholder="(00) 00000-0000"
                    value={fields.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>E-MAIL</label>
                <input
                  type="email"
                  placeholder="voce@gmail.com"
                  value={fields.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>COMO GOSTARIA DE AJUDAR?</label>
                <textarea
                  rows={3}
                  placeholder="Conte um pouco sobre seu interesse."
                  value={fields.interest}
                  onChange={(e) => updateField('interest', e.target.value)}
                />
              </div>

              {error && <p role="alert" className="form-error">{error}</p>}
              <div className="volunteer-submit-wrap">
                <button type="submit" className="btn-primary-green" disabled={isSubmitting}>
                  {isSubmitting ? 'Enviando...' : 'Quero ser voluntário →'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
