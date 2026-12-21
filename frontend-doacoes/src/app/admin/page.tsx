'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminFetch } from '@/infrastructure/admin-fetch';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
const RECURSOS = ['doacoes-financeiras', 'doacoes-itens', 'doadores', 'voluntarios'];

const menu = [
  { nome: 'Visão geral', icone: '▦', rota: '/admin' },
  { nome: 'Acompanhamento', icone: '◷', rota: '/admin/acompanhamento' },
  { nome: 'Doações financeiras', icone: '＄', rota: '/admin/doacoes-financeiras' },
  { nome: 'Doações de itens', icone: '▣', rota: '/admin/doacoes-itens' },
  { nome: 'Doadores', icone: '♧', rota: '/admin/doadores' },
  { nome: 'Voluntários', icone: '♙', rota: '/admin/voluntarios' },
];

export default function AdminPage() {
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [menuAberto, setMenuAberto] = useState(false);
  const [totais, setTotais] = useState<(number | string)[]>(['…', '…', '…', '…']);

  useEffect(() => {
    if (!localStorage.getItem('admin_token')) return;
    Promise.all(
      RECURSOS.map(async (recurso) => {
        try {
          const resposta = await adminFetch(`${API_URL}/${recurso}`);
          return resposta.ok ? ((await resposta.json()) as unknown[]).length : '—';
        } catch {
          return '—';
        }
      })
    ).then(setTotais);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    const usuario = localStorage.getItem('admin_usuario');

    if (!token || !usuario) {
      router.replace('/admin/login');
      return;
    }

    try {
      setNome(JSON.parse(usuario).nome);
    } catch {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_usuario');
      router.replace('/admin/login');
    }
  }, [router]);

  function sair() {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_usuario');
    router.replace('/admin/login');
  }

  return (
    <main className="admin">
      <aside className={`sidebar ${menuAberto ? 'aberta' : ''}`}>
        <div className="marca">
<img
  className="logo"
  src="/logo.png"
  alt="Logo da instituição"
/>          <div>
            <strong>Doações</strong>
            <span>PAINEL ADMINISTRATIVO</span>
          </div>
        </div>

        <span className="menu-label">MENU PRINCIPAL</span>

        <nav>
  {menu.map((item, index) => (
    <button
      key={item.nome}
      className={`menu-item ${index === 0 ? 'ativo' : ''}`}
      onClick={() => {
        setMenuAberto(false);
        router.push(item.rota);
      }}
    >
      <span className="menu-icon">{item.icone}</span>
      {item.nome}
      {index === 0 && <span className="marcador" />}
    </button>
  ))}
</nav>

        <div className="sidebar-footer">
          <span className="footer-icon">?</span>
          <div>
            <strong>Área administrativa</strong>
            <span>Plataforma de doações</span>
          </div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMenuAberto(!menuAberto)}
          >
            ☰
          </button>

          <div className="breadcrumb">
            Administração <span>/</span> <strong>Visão geral</strong>
          </div>

          <div className="user-area">
            <div className="avatar">
              {(nome || 'A').charAt(0).toUpperCase()}
            </div>
            <div className="user-info">
              <strong>{nome || 'Administrador'}</strong>
              <span>Administrador</span>
            </div>
            <button className="logout" onClick={sair}>Sair ↗</button>
          </div>
        </header>

        <div className="content">
          <section className="welcome">
            <div>
              <span className="eyebrow">DASHBOARD</span>
              <h1>Visão geral</h1>
              <p>
                Acompanhe as doações e gerencie as atividades da plataforma.
              </p>
            </div>
            <div className="system-status">
              <span /> Painel administrativo
            </div>
          </section>

          <section className="stats">
            <article className="stat-card">
              <div className="stat-heading">
                <span>Doações financeiras</span>
                <div className="stat-icon green">＄</div>
              </div>
              <strong className="stat-number">{totais[0]}</strong>
              <span className="stat-caption">Total cadastrado</span>
            </article>

            <article className="stat-card">
              <div className="stat-heading">
                <span>Doações de itens</span>
                <div className="stat-icon blue">▣</div>
              </div>
              <strong className="stat-number">{totais[1]}</strong>
              <span className="stat-caption">Total cadastrado</span>
            </article>

            <article className="stat-card">
              <div className="stat-heading">
                <span>Doadores</span>
                <div className="stat-icon navy">♧</div>
              </div>
              <strong className="stat-number">{totais[2]}</strong>
              <span className="stat-caption">Pessoas cadastradas</span>
            </article>

            <article className="stat-card">
              <div className="stat-heading">
                <span>Voluntários</span>
                <div className="stat-icon yellow">♙</div>
              </div>
              <strong className="stat-number">{totais[3]}</strong>
              <span className="stat-caption">Pessoas cadastradas</span>
            </article>
          </section>

          <section className="bottom-grid">
            <article className="panel activity">
              <div className="panel-heading">
                <div>
                  <h2>Atividades recentes</h2>
                  <p>Acompanhe as movimentações da plataforma.</p>
                </div>
              </div>

              <div className="empty-state">
                <div className="empty-icon">◷</div>
                <strong>Doações aguardando retorno</strong>
                <p>Veja contatos, horários de entrega e Pix a conferir.</p>
                <button className="logout" onClick={() => router.push('/admin/acompanhamento')}>
                  Abrir acompanhamento →
                </button>
              </div>
            </article>

            <article className="panel shortcuts">
              <h2>Acesso rápido</h2>
              <p>Áreas de gerenciamento do sistema.</p>

              <div className="shortcut" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => router.push('/admin/doacoes-financeiras')}>
                <div className="shortcut-icon green">＄</div>
                <div>
                  <strong>Doações financeiras</strong>
                  <span>Gerenciar contribuições</span>
                </div>
                <span className="arrow">→</span>
              </div>

              <div className="shortcut" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => router.push('/admin/doacoes-itens')}>
                <div className="shortcut-icon blue">▣</div>
                <div>
                  <strong>Doações de itens</strong>
                  <span>Gerenciar itens recebidos</span>
                </div>
                <span className="arrow">→</span>
              </div>

              <div className="shortcut" role="button" tabIndex={0} style={{ cursor: 'pointer' }} onClick={() => router.push('/admin/doadores')}>
                <div className="shortcut-icon navy">♧</div>
                <div>
                  <strong>Doadores</strong>
                  <span>Consultar cadastros</span>
                </div>
                <span className="arrow">→</span>
              </div>
            </article>
          </section>

          <footer>
            <span>Plataforma de Doações</span>
            <span>Painel de gerenciamento</span>
          </footer>
        </div>
      </section>
            <style jsx>{`
        .admin {
          --navy: #0f2942;
          --green: #729b28;
          --teal: #227b9e;
          --bg: #f4f6f8;
          --muted: #64748b;
          --white: #ffffff;
          min-height: 100vh;
          display: flex;
          background: var(--bg);
          color: var(--navy);
          font-family: 'Plus Jakarta Sans', Arial, sans-serif;
        }

        .sidebar {
          width: 255px;
          min-height: 100vh;
          background: #0f2942;
          border-right: 1px solid #34516a;
          padding: 27px 18px;
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .marca {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 3px 8px 38px;
        }

        .logo {
  width: 43px;
  height: 43px;
  border-radius: 50%;
  object-fit: contain;
  background: white;
  flex-shrink: 0;
}

        .marca strong, .marca span {
          display: block;
        }

        .marca strong {
          color: #ffffff;
          font-size: 19px;
          font-weight: 800;
        }

        .marca span {
          font-size: 9px;
          letter-spacing: 1px;
          color: #cbd5e1;
          margin-top: 4px;
        }

        .menu-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.2px;
          color: #a9bfd2;
          padding: 0 12px 13px;
        }

        nav {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .menu-item {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          border: none;
          border-radius: 9px;
          background: transparent;
          padding: 13px 12px;
          color: #d6e1eb;
          text-align: left;
          font-family: inherit;
          font-size: 12px;
          cursor: pointer;
        }

        .menu-item.ativo {
          background: #edf4df;
          color: var(--green);
          font-weight: 700;
          cursor: pointer;
        }

        .menu-icon {
          width: 22px;
          font-size: 18px;
          text-align: center;
        }

        .marcador {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--green);
          margin-left: auto;
        }

        .menu-item small {
          font-size: 9px;
          margin-left: auto;
          color: #a9bfd2;
        }

        .sidebar-footer {
          margin-top: auto;
          border-top: 1px solid #34516a;
          padding: 20px 7px 0;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .footer-icon {
          width: 32px;
          height: 32px;
          border: 1px solid #7890a5;
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: #c2dce9;
        }

        .sidebar-footer strong, .sidebar-footer span {
          display: block;
        }

        .sidebar-footer strong {
          color: #ffffff;
          font-size: 10px;
        }

        .sidebar-footer div span {
          font-size: 9px;
          color: #a9bfd2;
          margin-top: 4px;
        }

        .main-area {
          flex: 1;
          min-width: 0;
        }

        .topbar {
          height: 76px;
          background: white;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 5%;
        }

        .breadcrumb {
          color: var(--muted);
          font-size: 12px;
        }

        .breadcrumb span {
          margin: 0 9px;
          color: #cbd5e1;
        }

        .breadcrumb strong {
          color: var(--navy);
        }

        .user-area {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .avatar {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #eaf0f6;
          color: var(--navy);
          font-weight: 800;
        }

        .user-info strong, .user-info span {
          display: block;
        }

        .user-info strong {
          font-size: 11px;
        }

        .user-info span {
          font-size: 10px;
          color: var(--muted);
          margin-top: 4px;
        }

        .logout {
          margin-left: 12px;
          border: 1px solid #cbd5e1;
          border-radius: 999px;
          padding: 9px 16px;
          color: var(--navy);
          background: white;
          font-family: inherit;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
        }

        .logout:hover {
          border-color: var(--green);
          color: var(--green);
        }

        .content {
          max-width: 1450px;
          padding: 38px 5%;
          margin: auto;
        }

        .welcome {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 29px;
        }

        .eyebrow {
          display: block;
          color: var(--green);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.3px;
          margin-bottom: 9px;
        }

        .welcome h1 {
          font-size: 29px;
          font-weight: 800;
          margin-bottom: 8px;
        }

        .welcome p {
          font-size: 13px;
          color: var(--muted);
        }

        .system-status {
          background: white;
          border: 1px solid #e2e8f0;
          padding: 10px 15px;
          border-radius: 999px;
          font-size: 10px;
          color: var(--muted);
          white-space: nowrap;
        }

        .system-status span {
          display: inline-block;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--green);
          margin-right: 7px;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 17px;
          margin-bottom: 23px;
        }

        .stat-card {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 21px;
          box-shadow: 0 4px 16px rgba(15, 41, 66, 0.04);
        }

        .stat-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          color: var(--muted);
          font-size: 11px;
          font-weight: 600;
        }

        .stat-icon, .shortcut-icon {
          width: 37px;
          height: 37px;
          border-radius: 10px;
          display: grid;
          place-items: center;
          font-size: 18px;
          flex-shrink: 0;
        }

        .green { background: #edf4df; color: var(--green); }
        .blue { background: #e4f0f5; color: var(--teal); }
        .navy { background: #eaf0f6; color: var(--navy); }
        .yellow { background: #fff4d9; color: #b58a24; }

        .stat-number {
          display: block;
          margin-top: 17px;
          font-size: 29px;
          font-weight: 800;
        }

        .stat-caption {
          display: block;
          color: #94a3b8;
          font-size: 10px;
          margin-top: 5px;
        }

        .bottom-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: 19px;
        }

        .panel {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 24px;
          min-width: 0;
        }

        .panel-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 10px;
        }

        .panel h2 {
          font-size: 15px;
          font-weight: 800;
          margin-bottom: 7px;
        }

        .panel-heading p, .shortcuts > p {
          font-size: 10px;
          color: var(--muted);
        }

        .integration {
          background: #eef2f6;
          color: var(--muted);
          padding: 7px 10px;
          border-radius: 999px;
          font-size: 9px;
          white-space: nowrap;
        }

        .empty-state {
          min-height: 225px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 20px;
        }

        .empty-icon {
          width: 52px;
          height: 52px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #edf4df;
          color: var(--green);
          font-size: 23px;
          margin-bottom: 14px;
        }

        .empty-state strong {
          font-size: 12px;
        }

        .empty-state p {
          max-width: 300px;
          font-size: 10px;
          line-height: 1.7;
          color: var(--muted);
          margin-top: 8px;
        }

        .shortcut {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 15px 0;
          border-bottom: 1px solid #e2e8f0;
        }

        .shortcut:last-child {
          border-bottom: none;
        }

        .shortcut strong, .shortcut span {
          display: block;
        }

        .shortcut strong {
          font-size: 10px;
        }

        .shortcut div:nth-child(2) span {
          color: var(--muted);
          font-size: 9px;
          margin-top: 4px;
        }

        .arrow {
          margin-left: auto;
          color: var(--teal);
          font-size: 17px;
        }

        footer {
          display: flex;
          justify-content: space-between;
          padding: 27px 0 5px;
          color: #94a3b8;
          font-size: 10px;
        }

        .mobile-menu {
          display: none;
        }

        @media (max-width: 1050px) {
          .stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .bottom-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 700px) {
          .sidebar {
            position: fixed;
            z-index: 20;
            top: 0;
            bottom: 0;
            left: -270px;
            transition: left 0.2s;
          }

          .sidebar.aberta {
            left: 0;
          }

          .mobile-menu {
            display: block;
            border: none;
            background: transparent;
            color: var(--navy);
            font-size: 22px;
          }

          .topbar {
            padding: 0 16px;
          }

          .user-info, .breadcrumb {
            display: none;
          }

          .content {
            padding: 28px 17px;
          }

          .welcome {
            align-items: flex-start;
            flex-direction: column;
          }

          .welcome h1 {
            font-size: 25px;
          }

          .stats {
            gap: 10px;
          }

          .stat-card {
            padding: 14px;
          }

          .stat-heading {
            font-size: 9px;
          }

          .panel {
            padding: 17px;
          }
        }

        @media (max-width: 390px) {
          .stats {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}