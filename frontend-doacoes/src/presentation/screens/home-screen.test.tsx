// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { INITIAL_BRICKS } from '@/infrastructure/seed/initial-bricks';
import { DependenciesProvider } from '@/presentation/providers/dependencies-provider';
import { HomeScreen } from './home-screen';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: () => {}, replace: () => {} }) }));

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

  it('só oferece o mural para doação recorrente a partir de R$ 100', async () => {
    const user = userEvent.setup();
    renderHome();

    await user.click(screen.getAllByText('Doar este valor →')[2]); // R$ 150
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).queryByText(/aparecer no mural/)).toBeNull();

    await user.click(within(dialog).getByText(/doar todo mês/));
    expect(within(dialog).getByText(/aparecer no mural/)).toBeTruthy();
  });

  it('doação de itens mostra o comprovante com a modalidade escolhida', async () => {
    const user = userEvent.setup();
    renderHome();

    await user.click(screen.getByText('Combinar entrega'));
    const dialog = screen.getByRole('dialog');
    await user.click(within(dialog).getByText('Alimentos'));
    await user.click(within(dialog).getByText('Entregar na escola'));
        await user.type(within(dialog).getByLabelText(/Descreva os itens/), 'Arroz');
    await user.type(within(dialog).getByLabelText(/responsável pela entrega/), 'Carla');
    await user.type(within(dialog).getByLabelText(/Telefone/), '83999999999');
    await user.type(within(dialog).getByLabelText(/Data disponível/), '2026-12-22');
    await user.type(within(dialog).getByLabelText(/Horário disponível/), '10:00');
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
