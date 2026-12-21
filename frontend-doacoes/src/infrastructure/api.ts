
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ mensagem: 'Erro na requisição' }));
    throw new Error(error.mensagem || error.message || `Erro HTTP ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}
export interface AdminLoginResponse {
  token: string;
  administrador: {
    id: number;
    nome: string;
    email: string;
  };
}

export const adminApi = {
  login: (email: string, senha: string) =>
    request<AdminLoginResponse>('/admin/login', {
      method: 'POST',
      body: JSON.stringify({ email, senha }),
    }),

  perfil: (token: string) =>
    request<AdminLoginResponse['administrador']>('/admin/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }),
};

export const doacoesApi = {
  // Doadores
  listarDoadores: (busca?: string) =>
    request<Array<{ id: number; nome: string; email?: string }>>(
      `/doadores${busca ? `?busca=${encodeURIComponent(busca)}` : ''}`
    ),

  criarDoador: (dados: {
    nome: string;
    email?: string;
    telefone?: string;
    coreUsuarioId?: string;
  }) =>
    request<{ id: number; nome: string }>('/doadores', {
      method: 'POST',
      body: JSON.stringify(dados),
    }),

  // Doações Financeiras
  listarDoacoesFinanceiras: (busca?: string) =>
    request<Array<{ id: number; valor: number | string; descricao?: string }>>(
      `/doacoes-financeiras${busca ? `?busca=${encodeURIComponent(busca)}` : ''}`
    ),

  criarDoacaoFinanceira: (dados: {
    doadorId: number;
    valor: number;
    formaPagamento: string;
    status: string;
    descricao?: string;
  }) =>
    request<{ id: number }>('/doacoes-financeiras', {
      method: 'POST',
      body: JSON.stringify(dados),
    }),

  // Doações de Itens
  listarDoacoesItens: (busca?: string) =>
    request(`/doacoes-itens${busca ? `?busca=${encodeURIComponent(busca)}` : ''}`),

  criarDoacaoItem: (dados: {
    doadorId: number;
    descricao: string;
    quantidade: number;
    precisaTransporte: boolean;
    endereco?: string;
    responsavelEntrega: string;
    dataDisponibilidade: string;
    horarioDisponibilidade: string;
    status: string;
  }) =>
    request<{ id: number }>('/doacoes-itens', {
      method: 'POST',
      body: JSON.stringify(dados),
    }),

  // Voluntários
  criarVoluntario: (dados: {
    nome: string;
    email: string;
    telefone?: string;
    interesse?: string;
  }) =>
    request('/voluntarios', {
      method: 'POST',
      body: JSON.stringify(dados),
    }),

  // Mural de Doadores
  listarMural: (visivel?: boolean) =>
    request<Array<{
      id: number;
      doadorId: number;
      doacaoFinanceiraId?: number;
      visivel: boolean;
    }>>(`/mural${visivel !== undefined ? `?visivel=${visivel}` : ''}`),

  publicarNoMural: (dados: {
    doadorId: number;
    doacaoFinanceiraId?: number;
    doacaoItemId?: number;
    visivel: boolean;
  }) =>
    request<{ id: number }>('/mural', {
      method: 'POST',
      body: JSON.stringify(dados),
    }),
};
