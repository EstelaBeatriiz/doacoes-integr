'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminFetch } from '@/infrastructure/admin-fetch';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

type Doador = { id: number; nome: string; telefone?: string };
type Item = {
  id: number; doadorId: number; descricao: string; quantidade: number; status: string;
  endereco?: string; precisaTransporte: boolean;
  responsavelEntrega?: string; dataDisponibilidade?: string; horarioDisponibilidade?: string;
};
type Dinheiro = { id: number; doadorId: number; valor: number; status: string; descricao?: string; recorrente?: boolean };

export default function AcompanhamentoPage() {
  const router = useRouter();
  const [itens, setItens] = useState<Item[]>([]);
  const [pix, setPix] = useState<Dinheiro[]>([]);
  const [doadores, setDoadores] = useState<Doador[]>([]);
  const [aviso, setAviso] = useState('Carregando...');

  const carregar = useCallback(async () => {
    try {
      const [a, b, c] = await Promise.all(
        ['doacoes-itens', 'doacoes-financeiras', 'doadores'].map(async (rota) => {
          const resposta = await adminFetch(`${API_URL}/${rota}`);
          if (!resposta.ok) throw new Error();
          return resposta.json();
        })
      );
      setItens(a);
      setPix(b);
      setDoadores(c);
      setAviso('');
    } catch {
      setAviso('Não foi possível carregar as doações.');
    }
  }, []);

  useEffect(() => {
    if (!localStorage.getItem('admin_token')) {
      router.replace('/admin/login');
      return;
    }
    void carregar();
  }, [router, carregar]);

  async function mudar(rota: string, id: number, status: string) {
    const resposta = await adminFetch(`${API_URL}/${rota}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (resposta.ok) await carregar();
    else setAviso('Não foi possível atualizar.');
  }

  const doador = (id: number) => doadores.find((d) => d.id === id);
  const data = (valor?: string) => (valor ? valor.split('-').reverse().join('/') : '—');
  const pendente = (status: string) => status.toLowerCase() === 'pendente';
  const itensPendentes = itens.filter((i) => pendente(i.status));
  const pixPendentes = pix.filter((p) => pendente(p.status));
  const celula = { padding: 10, borderBottom: '1px solid #e2e8f0', textAlign: 'left' as const, verticalAlign: 'top' as const };
  const caixa = { background: 'white', borderRadius: 12, padding: 20, marginTop: 20, overflowX: 'auto' as const };

  return (
    <main style={{ minHeight: '100vh', background: '#f4f6f8', color: '#0f2942', padding: 24 }}>
      <button onClick={() => router.push('/admin')}>← Voltar ao painel</button>
      <h1>Acompanhamento de doações</h1>
      <p>Área exclusiva do gestor.</p>
      {aviso && <p role="status">{aviso}</p>}

      <section style={caixa}>
        <h2>Entregas a combinar ({itensPendentes.length})</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr>{['Doador', 'Itens', 'Quem entrega', 'Telefone', 'Quando', 'Endereço', 'Ação'].map((t) => <th key={t} style={celula}>{t}</th>)}</tr>
          </thead>
          <tbody>
            {itensPendentes.map((i) => (
              <tr key={i.id}>
                <td style={celula}>{doador(i.doadorId)?.nome}</td>
                <td style={celula}>{i.quantidade} un. {i.descricao}</td>
                <td style={celula}>{i.responsavelEntrega ?? '—'}</td>
                <td style={celula}>{doador(i.doadorId)?.telefone ?? '—'}</td>
                <td style={celula}>{data(i.dataDisponibilidade)} {i.horarioDisponibilidade}</td>
                <td style={celula}>{i.endereco ?? '—'}{i.precisaTransporte ? ' (precisa de coleta)' : ''}</td>
                <td style={celula}><button onClick={() => mudar('doacoes-itens', i.id, 'Recebida')}>Marcar recebida</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section style={caixa}>
        <h2>Pix a conferir ({pixPendentes.length})</h2>
        <p>Confira no extrato do banco antes de confirmar. O código de cada doação é DOA + número.</p>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr>{['Código', 'Doador', 'Valor', 'Recorrente', 'Mensagem', 'Ação'].map((t) => <th key={t} style={celula}>{t}</th>)}</tr>
          </thead>
          <tbody>
            {pixPendentes.map((p) => (
              <tr key={p.id}>
                <td style={celula}>DOA{p.id}</td>
                <td style={celula}>{doador(p.doadorId)?.nome}</td>
                <td style={celula}>{p.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
                <td style={celula}>{p.recorrente ? 'Sim' : 'Não'}</td>
                <td style={celula}>{p.descricao}</td>
                <td style={celula}>
                  <button onClick={() => mudar('doacoes-financeiras', p.id, 'confirmada')}>Confirmar</button>{' '}
                  <button onClick={() => mudar('doacoes-financeiras', p.id, 'cancelada')}>Cancelar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
