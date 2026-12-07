// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import App from './App';

function renderApp(initialEntries: string[] = ['/']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <App />
    </MemoryRouter>,
  );
}

describe('Mesma Prateleira — Testes de integração de interface', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('exibe estado inicial, cálculo parcial, comparação completa e empate', async () => {
    const user = userEvent.setup();
    renderApp();

    expect(
      screen.getByText(/Pronto para colocar na mesma prateleira/i),
    ).toBeInTheDocument();

    const card1 = screen.getByRole('article', { name: 'Produto 1' });
    const card2 = screen.getByRole('article', { name: 'Produto 2' });

    await user.type(within(card1).getByLabelText(/Nome opcional/i), 'Café 500g');
    await user.type(within(card1).getByLabelText(/Preço/i), '15,00');
    await user.type(within(card1).getByLabelText(/Quantidade/i), '500');

    expect(screen.getByText(/Cálculo parcial/i)).toBeInTheDocument();

    await user.type(within(card2).getByLabelText(/Nome opcional/i), 'Café 1kg');
    await user.type(within(card2).getByLabelText(/Preço/i), '28,00');
    await user.type(within(card2).getByLabelText(/Quantidade/i), '1');
    await user.selectOptions(within(card2).getByLabelText(/Unidade/i), 'kg');

    expect(screen.getByRole('heading', { name: /Café 1kg/i })).toHaveTextContent('28,00/kg');
    expect(screen.getByText(/6,7% mais barato que a segunda opção/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Copiar resumo/i }));
    expect(screen.getByRole('button', { name: /Copiado!/i })).toBeInTheDocument();

    // Testa empate
    const price2 = within(card2).getByLabelText(/Preço/i);
    await user.clear(price2);
    await user.type(price2, '30,00');
    expect(screen.getByText(/Empate no menor preço/i)).toBeInTheDocument();
  });

  it('permite adicionar, remover produto, alinhar unidades incompatíveis e limpar', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: /Adicionar produto/i }));
    expect(screen.getByRole('article', { name: 'Produto 3' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Remover item 3' }));
    expect(screen.queryByRole('article', { name: 'Produto 3' })).not.toBeInTheDocument();

    const card1 = screen.getByRole('article', { name: 'Produto 1' });
    const card2 = screen.getByRole('article', { name: 'Produto 2' });

    await user.type(within(card1).getByLabelText(/Preço/i), '10,00');
    await user.type(within(card1).getByLabelText(/Quantidade/i), '500');
    await user.type(within(card2).getByLabelText(/Preço/i), '12,00');
    await user.type(within(card2).getByLabelText(/Quantidade/i), '500');
    await user.selectOptions(within(card2).getByLabelText(/Unidade/i), 'ml');

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent(/Unidades incompatíveis/i);

    await user.click(within(alert).getByRole('button', { name: /Alinhar todos/i }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Limpar/i }));
    expect(
      screen.getByText(/Pronto para colocar na mesma prateleira/i),
    ).toBeInTheDocument();
  });

  it('carrega exemplo pré-pronto, salva no histórico, reabre e exclui itens', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: /Carregar exemplo/i }));
    await user.click(screen.getByRole('button', { name: /Azeite de Oliva/i }));

    expect(screen.getByRole('heading', { name: /Lata 1L/i })).toBeInTheDocument();

    const titleInput = screen.getByLabelText(/Título opcional da comparação/i);
    await user.clear(titleInput);
    await user.type(titleInput, 'Azeite Promo');
    await user.click(screen.getByRole('button', { name: /Salvar comparação/i }));
    expect(screen.getByRole('button', { name: /Salvo no histórico!/i })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /Histórico/i }));
    expect(screen.getByText('Azeite Promo')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Reabrir/i }));
    expect(screen.getByRole('heading', { name: /Lata 1L/i })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /Histórico/i }));
    await user.click(screen.getByRole('button', { name: /Excluir comparação Azeite Promo/i }));
    expect(screen.getByText(/Nenhuma comparação salva ainda/i)).toBeInTheDocument();
  });

  it('permite limpar todo o histórico e navegar para a página Sobre', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: /Carregar exemplo/i }));
    await user.click(screen.getByRole('button', { name: /Papel Higiênico/i }));
    await user.click(screen.getByRole('button', { name: /Salvar comparação/i }));

    await user.click(screen.getByRole('link', { name: /Histórico/i }));
    await user.click(screen.getByRole('button', { name: /Limpar tudo/i }));
    expect(screen.getByText(/Nenhuma comparação salva ainda/i)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /Sobre/i }));
    expect(screen.getByRole('heading', { name: /O que é reduflação/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Ofertas patrocinadas da semana/i }),
    ).toBeInTheDocument();
  });
});
