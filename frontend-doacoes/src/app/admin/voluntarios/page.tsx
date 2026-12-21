
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

const menu = [
  { nome: 'Visão geral', icone: '▦', rota: '/admin' },
  { nome: 'Acompanhamento', icone: '◷', rota: '/admin/acompanhamento' },
  { nome: 'Doações financeiras', icone: '＄', rota: '/admin/doacoes-financeiras' },
  { nome: 'Doações de itens', icone: '▣', rota: '/admin/doacoes-itens' },
  { nome: 'Doadores', icone: '♧', rota: '/admin/doadores' },
  { nome: 'Voluntários', icone: '♙', rota: '/admin/voluntarios' },
];

export default function VoluntariosPage() {
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [menuAberto, setMenuAberto] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [form, setForm] = useState({
    nome: '',
    email: '',
    telefone: '',
    interesse: '',
  });

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    const usuario = localStorage.getItem('admin_usuario');

    if (!token || !usuario) {
      router.replace('/admin/login');
      return;
    }

    try {
      setNome(JSON.parse(usuario).nome || 'Administrador');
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

  async function cadastrar(e: React.FormEvent) {
    e.preventDefault();
    setErro('');
    setMensagem('');
    setCarregando(true);

    try {
      const resposta = await fetch(`${API_URL}/voluntarios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: form.nome,
          email: form.email,
          telefone: form.telefone || undefined,
          interesse: form.interesse || undefined,
        }),
      });

      const resultado = await resposta.json().catch(() => ({}));
      if (!resposta.ok) {
        throw new Error(resultado.mensagem || 'Não foi possível cadastrar o voluntário.');
      }

      setMensagem('Voluntário cadastrado com sucesso!');
      setForm({ nome: '', email: '', telefone: '', interesse: '' });
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Erro ao cadastrar.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="admin">
      <aside className={`sidebar ${menuAberto ? 'aberta' : ''}`}>
        <div className="marca">
          <img src="/logo.png" alt="Logo" className="logo" />
          <div><strong>Doações</strong><span>PAINEL ADMINISTRATIVO</span></div>
        </div>
        <span className="menu-label">MENU PRINCIPAL</span>
        <nav>
          {menu.map((item) => (
            <button key={item.nome} className={`menu-item ${item.rota === '/admin/voluntarios' ? 'ativo' : ''}`}
              onClick={() => { setMenuAberto(false); router.push(item.rota); }}>
              <span className="menu-icon">{item.icone}</span>{item.nome}
              {item.rota === '/admin/voluntarios' && <span className="marcador" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer"><span className="footer-icon">?</span><div><strong>Área administrativa</strong><span>Plataforma de doações</span></div></div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuAberto(!menuAberto)}>☰</button>
          <div className="breadcrumb">Administração <span>/</span> <strong>Voluntários</strong></div>
          <div className="user-area">
            <div className="avatar">{(nome || 'A').charAt(0).toUpperCase()}</div>
            <div className="user-info"><strong>{nome || 'Administrador'}</strong><span>Administrador</span></div>
            <button className="logout" onClick={sair}>Sair ↗</button>
          </div>
        </header>

        <div className="content">
          <section className="welcome">
            <div><span className="eyebrow">GERENCIAMENTO</span><h1>Voluntários</h1><p>Cadastre pessoas interessadas em colaborar com a plataforma.</p></div>
          </section>

          <section className="stats">
            <article className="stat-card">
              <div className="stat-heading"><span>Cadastro de voluntários</span><div className="stat-icon green">♙</div></div>
              <strong className="stat-number">+</strong>
              <span className="stat-caption">Receba novos colaboradores</span>
            </article>
            <article className="stat-card">
              <div className="stat-heading"><span>Participação</span><div className="stat-icon blue">✓</div></div>
              <strong className="stat-number">Apoio</strong>
              <span className="stat-caption">Fortalecendo a rede de doações</span>
            </article>
            <article className="stat-card">
              <div className="stat-heading"><span>Contribuição</span><div className="stat-icon yellow">♡</div></div>
              <strong className="stat-number">Juntos</strong>
              <span className="stat-caption">Cada pessoa faz a diferença</span>
            </article>
          </section>

          <section className="panel">
            <div className="panel-heading">
              <div><h2>Novo voluntário</h2><p>Preencha os dados para registrar uma pessoa voluntária.</p></div>
            </div>

            {erro && <div className="erro">{erro}</div>}
            {mensagem && <div className="sucesso">{mensagem}</div>}

            <form onSubmit={cadastrar}>
              <div className="form-grid">
                <label>Nome completo<input required value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} placeholder="Nome do voluntário" /></label>
                <label>E-mail<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@exemplo.com" /></label>
                <label>Telefone<input value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} placeholder="(00) 00000-0000" /></label>
                <label>Área de interesse<select value={form.interesse} onChange={(e) => setForm({ ...form, interesse: e.target.value })}><option value="">Selecione uma área</option><option value="Organização">Organização</option><option value="Arrecadação">Arrecadação</option><option value="Entrega de doações">Entrega de doações</option><option value="Divulgação">Divulgação</option><option value="Outros">Outros</option></select></label>
              </div>
              <div className="form-actions">
                <button className="botao-principal" type="submit" disabled={carregando}>{carregando ? 'Cadastrando...' : 'Cadastrar voluntário'}</button>
              </div>
            </form>
          </section>

          <section className="panel informativo">
            <div className="informativo-icon">♡</div>
            <div><h2>Faça parte dessa iniciativa</h2><p>Os dados cadastrados serão registrados na plataforma para apoiar a organização das atividades de voluntariado.</p></div>
          </section>

          <footer className="page-footer"><span>Plataforma de Doações</span><span>Painel de gerenciamento</span></footer>
        </div>
      </section>

      <style jsx>{`
        .admin{--navy:#0f2942;--green:#729b28;--teal:#227b9e;--bg:#f4f6f8;--muted:#64748b;min-height:100vh;display:flex;background:var(--bg);color:var(--navy);font-family:'Plus Jakarta Sans',Arial,sans-serif}
        .sidebar{width:255px;min-height:100vh;background:#0f2942;border-right:1px solid #34516a;padding:27px 18px;display:flex;flex-direction:column;flex-shrink:0}
        .marca{display:flex;align-items:center;gap:12px;padding:3px 8px 38px}.logo{width:43px;height:43px;border-radius:50%;object-fit:contain;background:white;flex-shrink:0}.marca strong,.marca span{display:block}.marca strong{color:white;font-size:19px;font-weight:800}.marca span{font-size:9px;letter-spacing:1px;color:#cbd5e1;margin-top:4px}
        .menu-label{font-size:10px;font-weight:700;letter-spacing:1.2px;color:#a9bfd2;padding:0 12px 13px}nav{display:flex;flex-direction:column;gap:6px}.menu-item{display:flex;align-items:center;gap:12px;width:100%;border:0;border-radius:9px;background:transparent;padding:13px 12px;color:#d6e1eb;text-align:left;font-family:inherit;font-size:12px;cursor:pointer}.menu-item:hover{background:#1b3b56}.menu-item.ativo{background:#edf4df;color:var(--green);font-weight:700}.menu-icon{width:22px;font-size:18px;text-align:center}.marcador{width:6px;height:6px;border-radius:50%;background:var(--green);margin-left:auto}
        .sidebar-footer{margin-top:auto;border-top:1px solid #34516a;padding:20px 7px 0;display:flex;align-items:center;gap:10px}.footer-icon{width:32px;height:32px;border:1px solid #7890a5;border-radius:50%;display:grid;place-items:center;color:#c2dce9}.sidebar-footer strong,.sidebar-footer div span{display:block}.sidebar-footer strong{color:white;font-size:10px}.sidebar-footer div span{font-size:9px;color:#a9bfd2;margin-top:4px}
        .main-area{flex:1;min-width:0}.topbar{height:76px;background:white;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;padding:0 5%}.breadcrumb{color:var(--muted);font-size:12px}.breadcrumb span{margin:0 9px;color:#cbd5e1}.breadcrumb strong{color:var(--navy)}
        .user-area{display:flex;align-items:center;gap:11px}.avatar{width:38px;height:38px;display:grid;place-items:center;border-radius:50%;background:#eaf0f6;color:var(--navy);font-weight:800}.user-info strong,.user-info span{display:block}.user-info strong{font-size:11px}.user-info span{font-size:10px;color:var(--muted);margin-top:4px}.logout{margin-left:12px;border:1px solid #cbd5e1;border-radius:999px;padding:9px 16px;color:var(--navy);background:white;font-family:inherit;font-size:11px;font-weight:600;cursor:pointer}.logout:hover{border-color:var(--green);color:var(--green)}
        .content{max-width:1450px;padding:38px 5%;margin:auto}.welcome{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:29px}.eyebrow{display:block;color:var(--green);font-size:11px;font-weight:800;letter-spacing:1.3px;margin-bottom:9px}.welcome h1{font-size:29px;font-weight:800;margin-bottom:8px}.welcome p{font-size:13px;color:var(--muted)}
        .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:17px;margin-bottom:23px}.stat-card{background:white;border:1px solid #e2e8f0;border-radius:14px;padding:21px;box-shadow:0 4px 16px #0f29420a}.stat-heading{display:flex;justify-content:space-between;align-items:center;gap:8px;color:var(--muted);font-size:11px;font-weight:600}.stat-icon{width:37px;height:37px;border-radius:10px;display:grid;place-items:center;font-size:16px}.green{background:#edf4df;color:var(--green)}.blue{background:#e4f0f5;color:var(--teal)}.yellow{background:#fff4d9;color:#b58a24}.stat-number{display:block;margin-top:17px;font-size:27px;font-weight:800}.stat-caption{display:block;color:#94a3b8;font-size:10px;margin-top:5px}
        .panel{background:white;border:1px solid #e2e8f0;border-radius:14px;padding:24px;margin-bottom:22px;min-width:0}.panel-heading{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:22px}.panel-heading h2{font-size:15px;font-weight:800;margin-bottom:7px}.panel-heading p{font-size:10px;color:var(--muted)}
        .form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.form-grid label{display:flex;flex-direction:column;gap:8px;font-size:11px;font-weight:700;color:#475569}.form-grid input,.form-grid select{width:100%;box-sizing:border-box;padding:12px 13px;border:1px solid #dbe3ea;border-radius:8px;outline:none;font:inherit;font-size:11px;background:white}.form-grid input:focus,.form-grid select:focus{border-color:var(--teal)}.form-actions{display:flex;gap:10px;margin-top:22px}.botao-principal{border:0;border-radius:8px;padding:12px 18px;background:var(--navy);color:white;font-family:inherit;font-size:11px;font-weight:700;cursor:pointer}.botao-principal:disabled{opacity:.6;cursor:wait}
        .informativo{display:flex;align-items:center;gap:17px;background:#fafff4;border-color:#e2edcf}.informativo-icon{width:45px;height:45px;flex-shrink:0;display:grid;place-items:center;border-radius:12px;background:#edf4df;color:var(--green);font-size:23px}.informativo h2{font-size:14px;margin-bottom:6px}.informativo p{font-size:11px;line-height:1.7;color:var(--muted)}
        .erro,.sucesso{padding:12px;border-radius:7px;margin-bottom:15px;font-size:12px}.erro{background:#fff1f1;color:#b42318}.sucesso{background:#edf7e8;color:#27834a}.page-footer{display:flex;justify-content:space-between;padding:27px 0 5px;color:#94a3b8;font-size:10px}.mobile-menu{display:none}
        @media(max-width:1050px){.stats{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:700px){.sidebar{position:fixed;z-index:20;top:0;bottom:0;left:-270px;transition:left .2s}.sidebar.aberta{left:0}.mobile-menu{display:block;border:0;background:transparent;color:var(--navy);font-size:22px}.topbar{padding:0 16px}.user-info,.breadcrumb{display:none}.content{padding:28px 17px}.welcome{align-items:flex-start;flex-direction:column}.welcome h1{font-size:25px}.stats,.form-grid{grid-template-columns:1fr}.panel{padding:17px}.panel-heading{align-items:stretch;flex-direction:column}}
      `}</style>
    </main>
  );
}
