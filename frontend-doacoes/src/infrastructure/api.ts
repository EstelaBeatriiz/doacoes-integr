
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
  criarDoacaoFinanceira: (dados: {
    nome: string;
    email?: string;
    valor: number;
    descricao: string;
    recorrente: boolean;
    mostrarNoMural: boolean;
  }) =>
    request<{ id: number; pix: { copiaECola: string; qrCode: string } | null }>('/publico/doacoes-financeiras', {
      method: 'POST',
      body: JSON.stringify(dados),
    }),

  criarDoacaoItem: (dados: {
    nome: string;
    telefone: string;
    descricao: string;
    quantidade: number;
    precisaTransporte: boolean;
    endereco?: string;
    responsavelEntrega: string;
    dataDisponibilidade: string;
    horarioDisponibilidade: string;
  }) =>
    request<{ id: number }>('/publico/doacoes-itens', { method: 'POST', body: JSON.stringify(dados) }),

  criarVoluntario: (dados: { nome: string; email: string; telefone?: string; interesse?: string }) =>
    request('/voluntarios', { method: 'POST', body: JSON.stringify(dados) }),

  listarMural: () =>
    request<Array<{ id: number; nome: string; mensagem: string; valor: number }>>('/publico/mural', { cache: 'no-store' }),
};
