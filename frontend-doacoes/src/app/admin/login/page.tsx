
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminApi } from '@/infrastructure/api';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      const resposta = await adminApi.login(email, senha);

      localStorage.setItem('admin_token', resposta.token);
      localStorage.setItem(
        'admin_usuario',
        JSON.stringify(resposta.administrador)
      );

      router.push('/admin');
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível entrar.'
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-brand">
<img className="brand-logo" src="/logo.png" alt="Logo da instituição" />
        <div className="brand-content">
          <span className="brand-label">PLATAFORMA DE DOAÇÕES</span>
          <h1>Solidariedade que transforma vidas.</h1>
          <p>
            Gerencie contribuições, acompanhe doações e organize
            as ações da nossa plataforma em um só lugar.
          </p>

          <div className="brand-decoration">
            <span>01</span>
            <div />
            <span>02</span>
            <div />
            <span>03</span>
          </div>
        </div>

        <span className="brand-footer">
          © {new Date().getFullYear()} Plataforma de Doações
        </span>
      </section>

      <section className="login-area">
        <div className="login-card">
<img className="login-icon" src="/logo.png" alt="Logo da instituição" />
          <span className="welcome-label">BEM-VINDO DE VOLTA</span>
          <h2>Acesso administrativo</h2>
          <p className="login-description">
            Entre com suas credenciais para acessar o painel de gerenciamento.
          </p>

          <form onSubmit={handleLogin}>
            <div className="form-field">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="senha">Senha</label>
              <input
                id="senha"
                type="password"
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />
            </div>

            {erro && <div className="login-error">{erro}</div>}

            <button type="submit" disabled={carregando}>
              {carregando ? 'Entrando...' : 'Entrar no painel'}
              {!carregando && <span>→</span>}
            </button>
          </form>

          <div className="login-security">
            <span>●</span>
            Acesso restrito a administradores autorizados.
          </div>
        </div>

        <span className="mobile-footer">
          © {new Date().getFullYear()} Plataforma de Doações
        </span>
      </section>

      <style jsx>{`
        .login-page {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #f4f6f8;
          color: #0f2942;
          font-family: Arial, sans-serif;
        }

        .login-brand {
          min-height: 100vh;
          padding: 55px 9%;
          background: #0f2942;
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .brand-logo,
            .login-icon {
            width: 64px;
            height: 64px;
            border-radius: 50%;
            object-fit: contain;
            background: white;
            display: block;
            flex-shrink: 0;
        }

        .brand-content {
          max-width: 490px;
        }

        .brand-label {
          color: #a7cb69;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .brand-content h1 {
          margin-top: 22px;
          font-size: clamp(34px, 4vw, 50px);
          line-height: 1.15;
          font-weight: 800;
        }

        .brand-content p {
          margin-top: 22px;
          max-width: 410px;
          color: #cbd5e1;
          font-size: 16px;
          line-height: 1.8;
        }

        .brand-decoration {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 42px;
          color: #a7cb69;
          font-size: 12px;
          font-weight: 700;
        }

        .brand-decoration div {
          width: 45px;
          height: 2px;
          background: #49627a;
        }

        .brand-footer {
          color: #aebdca;
          font-size: 12px;
        }

        .login-area {
          min-height: 100vh;
          padding: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-card {
          width: 100%;
          max-width: 440px;
          padding: 42px;
          border: 1px solid #e2e8f0;
          border-radius: 20px;
          background: white;
          box-shadow: 0 18px 50px rgba(15, 41, 66, 0.09);
        }

        .login-icon {
          margin-bottom: 32px;
          background: #0f2942;
        }

        .welcome-label {
          color: #729b28;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .login-card h2 {
          margin-top: 10px;
          font-size: 29px;
          font-weight: 800;
          color: #0f2942;
        }

        .login-description {
          margin-top: 12px;
          margin-bottom: 30px;
          color: #64748b;
          font-size: 14px;
          line-height: 1.7;
        }

        .form-field {
          margin-bottom: 22px;
        }

        .form-field label {
          display: block;
          margin-bottom: 9px;
          color: #0f2942;
          font-size: 13px;
          font-weight: 700;
        }

        .form-field input {
          width: 100%;
          height: 49px;
          padding: 0 15px;
          border: 1px solid #cbd5e1;
          border-radius: 9px;
          background: #f8fafc;
          color: #0f2942;
          font-size: 14px;
          outline: none;
          transition: 0.2s;
        }

        .form-field input:focus {
          border-color: #729b28;
          background: white;
          box-shadow: 0 0 0 3px rgba(114, 155, 40, 0.12);
        }

        .login-card form button {
          width: 100%;
          height: 50px;
          padding: 0 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          border: none;
          border-radius: 9px;
          background: #729b28;
          color: white;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.2s;
        }

        .login-card form button:hover {
          background: #628620;
        }

        .login-card form button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .login-card form button span {
          font-size: 20px;
        }

        .login-error {
          margin-bottom: 18px;
          padding: 12px;
          border-radius: 8px;
          background: #fef2f2;
          color: #b91c1c;
          font-size: 13px;
        }

        .login-security {
          margin-top: 25px;
          text-align: center;
          color: #64748b;
          font-size: 11px;
        }

        .login-security span {
          margin-right: 6px;
          color: #729b28;
        }

        .mobile-footer {
          display: none;
        }

        @media (max-width: 850px) {
          .login-page {
            grid-template-columns: 1fr;
          }

          .login-brand {
            display: none;
          }

          .login-area {
            padding: 24px;
          }

          .login-card {
            padding: 30px 24px;
          }

          .mobile-footer {
            display: block;
            position: absolute;
            bottom: 20px;
            color: #64748b;
            font-size: 11px;
          }
        }
      `}</style>
    </main>
  );
}
