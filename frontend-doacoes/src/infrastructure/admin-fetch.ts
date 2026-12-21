/** fetch que envia o token do gestor; volta ao login se a sessão expirar. */
export async function adminFetch(url: string, options: RequestInit = {}): Promise<Response> {
  const headers = new Headers(options.headers);
  headers.set('Authorization', `Bearer ${localStorage.getItem('admin_token') ?? ''}`);
  const response = await fetch(url, { ...options, headers, cache: 'no-store' });
  if (response.status === 401) {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_usuario');
    window.location.replace('/admin/login');
  }
  return response;
}
