// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { INITIAL_BRICKS } from '@/infrastructure/seed/initial-bricks';
import { DependenciesProvider } from '@/presentation/providers/dependencies-provider';
import { HomeScreen } from './home-screen';

function renderHome() {
  return render(
    <DependenciesProvider initialBricks={INITIAL_BRICKS}>
      <HomeScreen initialBricks={INITIAL_BRICKS} />
    </DependenciesProvider>,
  );
}

const muralBricks = () =>
  document.querySelectorAll('#mural .mural-brick:not(.reserve-slot)');

beforeAll(() => {
  Element.prototype.scrollIntoView = () => {};
});
beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const method = init?.method ?? 'GET';
    let body: unknown = {};
    if (method === 'GET') body = url.includes('/mural') || url.includes('/doadores') || url.includes('/doacoes-financeiras') ? [] : {};
    else body = { id: 77, nome: 'Cadastro' };
    return new Response(JSON.stringify(body), { status: method === 'POST' ? 201 : 200, headers: { 'Content-Type': 'application/json' } });
  }));
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe('HomeScreen', () => {
  it('mostra o mural inicial', () => {
    renderHome();
    expect(muralBricks()).toHaveLength(INITIAL_BRICKS.length);
  });

  it('fluxo de doação em dinheiro adiciona um tijolo ao mural', async () => {
    const user = userEvent.setup();
    renderHome();

    await user.click(screen.getAllByText('Doar este valor →')[1]); // R$ 80
    const dialog = screen.getByRole('dialog');
    expect(dialog.querySelector('.amount-pill.active')).toBeNull(); // 80 não é um valor pré-definido (igual ao original)

    await user.type(within(dialog).getByPlaceholderText('Seu nome'), 'Lucas');
    await user.type(within(dialog).getByPlaceholderText(/mensagem curta/), 'Vai dar certo');
    await user.click(within(dialog).getByText('Confirmar'));
    expect(dialog.querySelector('.payment-value')?.textContent).toBe('R$ 80');

    await user.click(within(dialog).getByText('Registrar solicitação'));
    expect(await within(dialog).findByText('Solicitação enviada!')).toBeTruthy();

    await user.click(within(dialog).getByText('Voltar ao início'));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(muralBricks()).toHaveLength(INITIAL_BRICKS.length + 1);
    expect(screen.getAllByText('LUCAS').length).toBeGreaterThan(0);
  });

  it('não cria tijolo quando o doador desmarca a opção do mural', async () => {
    const user = userEvent.setup();
    renderHome();

    await user.click(screen.getByText('Reserve seu tijolo'));
    const dialog = screen.getByRole('dialog');
    await user.click(within(dialog).getByRole('checkbox'));
    await user.click(within(dialog).getByText('Confirmar'));
    await user.click(within(dialog).getByText('Registrar solicitação'));
    await within(dialog).findByText('Solicitação enviada!');
    await user.click(within(dialog).getByText('Voltar ao início'));

    expect(muralBricks()).toHaveLength(INITIAL_BRICKS.length);
  });

  it('doação de itens mostra o comprovante com a modalidade escolhida', async () => {
    const user = userEvent.setup();
    renderHome();

    await user.click(screen.getByText('Combinar entrega'));
    const dialog = screen.getByRole('dialog');
    await user.click(within(dialog).getByText('Alimentos'));
    await user.click(within(dialog).getByText('Entregar na escola'));
    expect(within(dialog).queryByPlaceholderText('Seu nome')).toBeNull();
    await user.click(within(dialog).getByText('Confirmar doação →'));

    expect(await within(dialog).findByText('Obrigado pelo seu gesto!')).toBeTruthy();
    const receipt = within(dialog.querySelector('.summary-receipt') as HTMLElement);
    expect(receipt.getByText('Anônimo')).toBeTruthy();
    expect(receipt.getByText('Alimentos')).toBeTruthy();
    expect(receipt.getByText('Entregar na escola')).toBeTruthy();
  });

  it('cadastro de voluntário mostra a confirmação', async () => {
    const user = userEvent.setup();
    renderHome();

    await user.type(screen.getByPlaceholderText('Seu nome'), 'Bia');
    await user.type(screen.getByPlaceholderText('voce@gmail.com'), 'bia@exemplo.com');
    await user.click(screen.getByText('Quero ser voluntário →', { selector: 'button[type=submit]' }));

    expect(await screen.findByText('Cadastro recebido!')).toBeTruthy();
  });
});
