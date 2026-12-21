
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminFetch } from '@/infrastructure/admin-fetch';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

const menu = [
  { nome: 'Visão geral', icone: '▦', rota: '/admin' },
  { nome: 'Acompanhamento', icone: '◷', rota: '/admin/acompanhamento' },
  { nome: 'Doações financeiras', icone: '＄', rota: '/admin/doacoes-financeiras' },
  { nome: 'Doações de itens', icone: '▣', rota: '/admin/doacoes-itens' },
  { nome: 'Doadores', icone: '♧', rota: '/admin/doadores' },
  { nome: 'Voluntários', icone: '♙', rota: '/admin/voluntarios' },
];

type Item = {
  id: number;
  doadorId: number;
  descricao: string;
  quantidade: number;
  precisaTransporte: boolean;
  endereco?: string;
  status: string;
  criadoEm: string;
};

type Doador = {
  id: number;
  nome: string;
};

export default function DoacoesItensPage() {
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [menuAberto, setMenuAberto] = useState(false);
  const [itens, setItens] = useState<Item[]>([]);
  const [doadores, setDoadores] = useState<Doador[]>([]);
  const [busca, setBusca] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [editando, setEditando] = useState<number | null>(null);
  const [salvando, setSalvando] = useState(false);
  const [form, setForm] = useState({
    doadorId: '',
    descricao: '',
    quantidade: '1',
    precisaTransporte: false,
    endereco: '',
    status: 'Pendente',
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

  async function carregarDados() {
    setCarregando(true);
    setErro('');

    try {
      const [resItens, resDoadores] = await Promise.all([
        adminFetch(`${API_URL}/doacoes-itens`),
        adminFetch(`${API_URL}/doadores`),
      ]);

      if (!resItens.ok || !resDoadores.ok) {
        throw new Error('Não foi possível carregar os dados.');
      }

      const [dadosItens, dadosDoadores] = await Promise.all([
        resItens.json(),
        resDoadores.json(),
      ]);

      setItens(Array.isArray(dadosItens) ? dadosItens : []);
      setDoadores(Array.isArray(dadosDoadores) ? dadosDoadores : []);
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Erro ao carregar dados.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  function limparFormulario() {
    setForm({
      doadorId: '',
      descricao: '',
      quantidade: '1',
      precisaTransporte: false,
      endereco: '',
      status: 'Pendente',
    });
    setEditando(null);
  }

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    setErro('');
    setMensagem('');
    setSalvando(true);

    try {
      const resposta = await adminFetch(
        `${API_URL}/doacoes-itens${editando ? `/${editando}` : ''}`,
        {
          method: editando ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            doadorId: Number(form.doadorId),
            descricao: form.descricao,
            quantidade: Number(form.quantidade),
            precisaTransporte: form.precisaTransporte,
            endereco: form.endereco || undefined,
            status: form.status,
          }),
        }
      );

      const resultado = await resposta.json().catch(() => ({}));
      if (!resposta.ok) {
        throw new Error(resultado.mensagem || 'Não foi possível salvar o registro.');
      }

      setMensagem(editando ? 'Doação atualizada com sucesso!' : 'Doação cadastrada com sucesso!');
      limparFormulario();
      await carregarDados();
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Erro ao salvar.');
    } finally {
      setSalvando(false);
    }
  }

  function editar(item: Item) {
    setEditando(item.id);
    setForm({
      doadorId: String(item.doadorId),
      descricao: item.descricao,
      quantidade: String(item.quantidade),
      precisaTransporte: item.precisaTransporte,
      endereco: item.endereco || '',
      status: item.status,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function excluir(id: number) {
    if (!window.confirm('Tem certeza que deseja excluir esta doação?')) return;

    try {
      const resposta = await adminFetch(`${API_URL}/doacoes-itens/${id}`, {
        method: 'DELETE',
      });

      if (!resposta.ok) throw new Error('Não foi possível excluir a doação.');

      setMensagem('Doação excluída com sucesso.');
      await carregarDados();
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Erro ao excluir.');
    }
  }

  async function atualizarStatus(id: number, status: string) {
    try {
      const resposta = await adminFetch(`${API_URL}/doacoes-itens/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      if (!resposta.ok) throw new Error('Não foi possível atualizar o status.');

      setItens((anteriores) =>
        anteriores.map((item) => item.id === id ? { ...item, status } : item)
      );
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Erro ao atualizar.');
    }
  }

  function nomeDoador(id: number) {
    return doadores.find((d) => d.id === id)?.nome || `Doador #${id}`;
  }

  const filtradas = itens.filter((item) => {
    const termo = busca.toLowerCase();
    return (
      item.descricao.toLowerCase().includes(termo) ||
      item.status.toLowerCase().includes(termo) ||
      nomeDoador(item.doadorId).toLowerCase().includes(termo) ||
      String(item.id).includes(termo)
    );
  });

  const quantidadeTotal = itens.reduce((soma, item) => soma + Number(item.quantidade), 0);
  const pendentes = itens.filter((item) => item.status.toLowerCase() === 'pendente').length;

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
            <button key={item.nome}
              className={`menu-item ${item.rota === '/admin/doacoes-itens' ? 'ativo' : ''}`}
              onClick={() => { setMenuAberto(false); router.push(item.rota); }}>
              <span className="menu-icon">{item.icone}</span>
              {item.nome}
              {item.rota === '/admin/doacoes-itens' && <span className="marcador" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span className="footer-icon">?</span>
          <div><strong>Área administrativa</strong><span>Plataforma de doações</span></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuAberto(!menuAberto)}>☰</button>
          <div className="breadcrumb">Administração <span>/</span> <strong>Doações de itens</strong></div>
          <div className="user-area">
            <div className="avatar">{(nome || 'A').charAt(0).toUpperCase()}</div>
            <div className="user-info"><strong>{nome || 'Administrador'}</strong><span>Administrador</span></div>
            <button className="logout" onClick={sair}>Sair ↗</button>
          </div>
        </header>

        <div className="content">
          <section className="welcome">
            <div><span className="eyebrow">GERENCIAMENTO</span><h1>Doações de itens</h1><p>Consulte e gerencie os itens disponibilizados pelos doadores.</p></div>
            <button className="botao-atualizar" onClick={carregarDados} disabled={carregando}>↻ {carregando ? 'Atualizando...' : 'Atualizar'}</button>
          </section>

          <section className="stats">
            <article className="stat-card"><div className="stat-heading"><span>Doações cadastradas</span><div className="stat-icon green">▣</div></div><strong className="stat-number">{itens.length}</strong><span className="stat-caption">Registros de itens</span></article>
            <article className="stat-card"><div className="stat-heading"><span>Quantidade de itens</span><div className="stat-icon blue">＋</div></div><strong className="stat-number">{quantidadeTotal}</strong><span className="stat-caption">Unidades disponibilizadas</span></article>
            <article className="stat-card"><div className="stat-heading"><span>Pendentes</span><div className="stat-icon yellow">◷</div></div><strong className="stat-number">{pendentes}</strong><span className="stat-caption">Aguardando andamento</span></article>
          </section>

          <section className="panel formulario">
            <div className="panel-heading"><div><h2>{editando ? 'Editar doação' : 'Cadastrar doação de item'}</h2><p>Preencha os dados da contribuição.</p></div></div>
            <form onSubmit={salvar}>
              <div className="form-grid">
                <label>Doador<select required value={form.doadorId} onChange={(e) => setForm({ ...form, doadorId: e.target.value })}><option value="">Selecione um doador</option>{doadores.map((d) => <option key={d.id} value={d.id}>{d.nome}</option>)}</select></label>
                <label>Descrição do item<input required value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} placeholder="Ex.: Cesta básica" /></label>
                <label>Quantidade<input required type="number" min="1" value={form.quantidade} onChange={(e) => setForm({ ...form, quantidade: e.target.value })} /></label>
                <label>Endereço<input value={form.endereco} onChange={(e) => setForm({ ...form, endereco: e.target.value })} placeholder="Local de retirada (opcional)" /></label>
                <label>Status<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option value="Pendente">Pendente</option><option value="Disponível">Disponível</option><option value="Recebida">Recebida</option><option value="Concluída">Concluída</option></select></label>
                <label className="check-label"><input type="checkbox" checked={form.precisaTransporte} onChange={(e) => setForm({ ...form, precisaTransporte: e.target.checked })} /> Necessita de transporte</label>
              </div>
              <div className="form-actions">
                <button className="botao-principal" type="submit" disabled={salvando}>{salvando ? 'Salvando...' : editando ? 'Salvar alterações' : 'Cadastrar doação'}</button>
                {editando && <button className="botao-secundario" type="button" onClick={limparFormulario}>Cancelar</button>}
              </div>
            </form>
          </section>

          <section className="panel">
            <div className="panel-heading">
              <div><h2>Lista de doações</h2><p>Visualize e acompanhe os registros de itens.</p></div>
              <input className="busca" type="search" placeholder="Buscar por item, doador ou status..." value={busca} onChange={(e) => setBusca(e.target.value)} />
            </div>

            {erro && <div className="erro">{erro}</div>}
            {mensagem && <div className="sucesso">{mensagem}</div>}

            {carregando ? <div className="empty-state">Carregando doações...</div> : filtradas.length === 0 ? (
              <div className="empty-state"><div className="empty-icon">▤</div><strong>Nenhuma doação encontrada</strong><p>Os registros cadastrados aparecerão aqui.</p></div>
            ) : (
              <div className="tabela-container">
                <table>
                  <thead><tr><th>ID</th><th>Item</th><th>Doador</th><th>Quantidade</th><th>Transporte</th><th>Status</th><th>Ações</th></tr></thead>
                  <tbody>
                    {filtradas.map((item) => (
                      <tr key={item.id}>
                        <td>#{item.id}</td><td><strong>{item.descricao}</strong>{item.endereco && <small className="descricao">{item.endereco}</small>}</td>
                        <td>{nomeDoador(item.doadorId)}</td><td>{item.quantidade}</td><td>{item.precisaTransporte ? 'Sim' : 'Não'}</td>
                        <td><select value={item.status} onChange={(e) => atualizarStatus(item.id, e.target.value)}><option value={item.status}>{item.status}</option><option value="Pendente">Pendente</option><option value="Disponível">Disponível</option><option value="Recebida">Recebida</option><option value="Concluída">Concluída</option></select></td>
                        <td className="acoes"><button className="editar" onClick={() => editar(item)}>Editar</button><button className="excluir" onClick={() => excluir(item.id)}>Excluir</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div className="rodape-tabela">Exibindo {filtradas.length} de {itens.length} registros</div>
          </section>

          <footer className="page-footer"><span>Plataforma de Doações</span><span>Painel de gerenciamento</span></footer>
        </div>
      </section>

      <style jsx>{`
        .admin{--navy:#0f2942;--green:#729b28;--teal:#227b9e;--bg:#f4f6f8;--muted:#64748b;min-height:100vh;display:flex;background:var(--bg);color:var(--navy);font-family:'Plus Jakarta Sans',Arial,sans-serif}
        .sidebar{width:255px;min-height:100vh;background:#0f2942;border-right:1px solid #34516a;padding:27px 18px;display:flex;flex-direction:column;flex-shrink:0}
        .marca{display:flex;align-items:center;gap:12px;padding:3px 8px 38px}.logo{width:43px;height:43px;border-radius:50%;object-fit:contain;background:white;flex-shrink:0}
        .marca strong,.marca span{display:block}.marca strong{color:white;font-size:19px;font-weight:800}.marca span{font-size:9px;letter-spacing:1px;color:#cbd5e1;margin-top:4px}
        .menu-label{font-size:10px;font-weight:700;letter-spacing:1.2px;color:#a9bfd2;padding:0 12px 13px}
        nav{display:flex;flex-direction:column;gap:6px}.menu-item{display:flex;align-items:center;gap:12px;width:100%;border:none;border-radius:9px;background:transparent;padding:13px 12px;color:#d6e1eb;text-align:left;font-family:inherit;font-size:12px;cursor:pointer}.menu-item:hover{background:#1b3b56}.menu-item.ativo{background:#edf4df;color:var(--green);font-weight:700}.menu-icon{width:22px;font-size:18px;text-align:center}.marcador{width:6px;height:6px;border-radius:50%;background:var(--green);margin-left:auto}
        .sidebar-footer{margin-top:auto;border-top:1px solid #34516a;padding:20px 7px 0;display:flex;align-items:center;gap:10px}.footer-icon{width:32px;height:32px;border:1px solid #7890a5;border-radius:50%;display:grid;place-items:center;color:#c2dce9}.sidebar-footer strong,.sidebar-footer div span{display:block}.sidebar-footer strong{color:white;font-size:10px}.sidebar-footer div span{font-size:9px;color:#a9bfd2;margin-top:4px}
        .main-area{flex:1;min-width:0}.topbar{height:76px;background:white;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;padding:0 5%}.breadcrumb{color:var(--muted);font-size:12px}.breadcrumb span{margin:0 9px;color:#cbd5e1}.breadcrumb strong{color:var(--navy)}
        .user-area{display:flex;align-items:center;gap:11px}.avatar{width:38px;height:38px;display:grid;place-items:center;border-radius:50%;background:#eaf0f6;color:var(--navy);font-weight:800}.user-info strong,.user-info span{display:block}.user-info strong{font-size:11px}.user-info span{font-size:10px;color:var(--muted);margin-top:4px}
        .logout{margin-left:12px;border:1px solid #cbd5e1;border-radius:999px;padding:9px 16px;color:var(--navy);background:white;font-family:inherit;font-size:11px;font-weight:600;cursor:pointer}.logout:hover{border-color:var(--green);color:var(--green)}
        .content{max-width:1450px;padding:38px 5%;margin:auto}.welcome{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:29px}.eyebrow{display:block;color:var(--green);font-size:11px;font-weight:800;letter-spacing:1.3px;margin-bottom:9px}.welcome h1{font-size:29px;font-weight:800;margin-bottom:8px}.welcome p{font-size:13px;color:var(--muted)}
        .botao-atualizar{background:var(--navy);color:white;border:none;border-radius:8px;padding:11px 17px;cursor:pointer;font-family:inherit;font-size:11px}.botao-atualizar:disabled{opacity:.6;cursor:wait}
        .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:17px;margin-bottom:23px}.stat-card{background:white;border:1px solid #e2e8f0;border-radius:14px;padding:21px;box-shadow:0 4px 16px #0f29420a}.stat-heading{display:flex;justify-content:space-between;align-items:center;gap:8px;color:var(--muted);font-size:11px;font-weight:600}.stat-icon{width:37px;height:37px;border-radius:10px;display:grid;place-items:center;font-size:16px;flex-shrink:0}.green{background:#edf4df;color:var(--green)}.blue{background:#e4f0f5;color:var(--teal)}.yellow{background:#fff4d9;color:#b58a24}.stat-number{display:block;margin-top:17px;font-size:29px;font-weight:800}.stat-caption{display:block;color:#94a3b8;font-size:10px;margin-top:5px}
        .panel{background:white;border:1px solid #e2e8f0;border-radius:14px;padding:24px;margin-bottom:22px;min-width:0}.panel-heading{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:22px}.panel-heading h2{font-size:15px;font-weight:800;margin-bottom:7px}.panel-heading p{font-size:10px;color:var(--muted)}
        .form-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:17px}.form-grid label{display:flex;flex-direction:column;gap:8px;font-size:11px;font-weight:700;color:#475569}.form-grid input:not([type=checkbox]),.form-grid select,.busca{width:100%;box-sizing:border-box;padding:11px 13px;border:1px solid #dbe3ea;border-radius:8px;outline:none;font:inherit;font-size:11px;background:white}.form-grid input:focus,.form-grid select:focus,.busca:focus{border-color:var(--teal)}.form-grid .check-label{flex-direction:row;align-items:center;font-weight:500}.form-actions{display:flex;gap:10px;margin-top:20px}.botao-principal,.botao-secundario{border:0;border-radius:8px;padding:11px 17px;background:var(--navy);color:white;font-family:inherit;font-size:11px;font-weight:700;cursor:pointer}.botao-secundario{background:#e9eef3;color:var(--navy)}
        .busca{max-width:340px}.tabela-container{overflow-x:auto}table{width:100%;border-collapse:collapse;text-align:left;font-size:11px}th{color:#64748b;background:#f8fafc;font-weight:700;padding:13px 12px;white-space:nowrap}td{padding:15px 12px;border-bottom:1px solid #edf1f4;color:#475569}td strong{color:#0f2942}.descricao{display:block;margin-top:5px;color:#94a3b8;font-size:10px}.acoes{white-space:nowrap}.editar,.excluir{border:0;border-radius:6px;padding:8px 10px;font-size:10px;cursor:pointer;margin-right:5px}.editar{background:#e4f0f5;color:var(--teal)}.excluir{background:#fff1f1;color:#c24141}.editar:hover{background:#d5e8f0}.excluir:hover{background:#fee2e2}
        .empty-state{min-height:200px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:20px;color:var(--muted);font-size:12px}.empty-icon{width:52px;height:52px;display:grid;place-items:center;border-radius:50%;background:#edf4df;color:var(--green);font-size:23px;margin-bottom:14px}.empty-state strong{color:var(--navy)}.empty-state p{font-size:10px;margin-top:8px}.erro,.sucesso{padding:12px;border-radius:7px;margin-bottom:15px;font-size:12px}.erro{background:#fff1f1;color:#b42318}.sucesso{background:#edf7e8;color:#27834a}.rodape-tabela{padding-top:16px;color:#94a3b8;font-size:10px}.page-footer{display:flex;justify-content:space-between;padding:27px 0 5px;color:#94a3b8;font-size:10px}.mobile-menu{display:none}
        @media(max-width:1050px){.stats{grid-template-columns:repeat(2,1fr)}.form-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:700px){.sidebar{position:fixed;z-index:20;top:0;bottom:0;left:-270px;transition:left .2s}.sidebar.aberta{left:0}.mobile-menu{display:block;border:0;background:transparent;color:var(--navy);font-size:22px}.topbar{padding:0 16px}.user-info,.breadcrumb{display:none}.content{padding:28px 17px}.welcome{align-items:flex-start;flex-direction:column}.welcome h1{font-size:25px}.stats,.form-grid{grid-template-columns:1fr}.panel{padding:17px}.panel-heading{align-items:stretch;flex-direction:column}.busca{max-width:100%}}
      `}</style>
    </main>
  );
}
