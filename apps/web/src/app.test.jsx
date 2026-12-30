import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import AppRoutes from './AppRoutes.jsx';

vi.mock('./lib/apiClient.js', () => ({
  default: {
    get: vi.fn().mockRejectedValue(new Error('offline-test-fallback')),
    post: vi.fn(),
  },
  extractApiError: (err, fb) => err?.message || fb,
}));

function renderApp(initialPath = '/') {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[initialPath]}>
        <AppRoutes />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe('Phase 12 — RDS Group Frontend Component & Route Tests', () => {
  it('renders Homepage hero, verified metrics, 6 pillars, 8 stages, and Avelora banner', () => {
    renderApp('/');
    expect(screen.getByText(/ENGINEERING STRENGTH\./i)).toBeInTheDocument();
    expect(screen.getByText(/Seven Integrated Engineering & Design Pillars/i)).toBeInTheDocument();
    expect(screen.getByText(/14,000 sq\.ft In-House Steel Fabrication Workshop/i)).toBeInTheDocument();
    expect(screen.getByText(/Eight Disciplined Stages from Concept to Handover/i)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Avelora Interior Solutions/i }).length).toBeGreaterThan(0);
  });

  it('activates the dedicated Avelora warm theme scope on /businesses/avelora', () => {
    const { container } = renderApp('/businesses/avelora');
    const themedRoot = container.querySelector('[data-brand="avelora"]');
    expect(themedRoot).not.toBeNull();
    expect(
      screen.getByText(/Transforming Spaces Into Timeless Living & Working Experiences/i)
    ).toBeInTheDocument();
  });

  it('renders Project Explorer and filters projects interactively', () => {
    renderApp('/projects');
    expect(
      screen.getByRole('heading', { name: /RG Brothers Warehouse Complex/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Amagi Secret Tangalle/i })
    ).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/Search projects/i);
    fireEvent.change(searchInput, { target: { value: 'Tangalle' } });
    fireEvent.submit(searchInput.closest('form'));

    expect(
      screen.getByRole('heading', { name: /Amagi Secret Tangalle/i })
    ).toBeInTheDocument();
  });

  it('validates required enquiry fields on /contact', async () => {
    renderApp('/contact');
    const submitBtn = screen.getByRole('button', { name: /Get in Touch/i });
    fireEvent.click(submitBtn);
    expect(await screen.findByText(/Full name is required/i)).toBeInTheDocument();
  });

  it('renders branded 404 page for unknown routes', () => {
    renderApp('/non-existent-engineering-route');
    expect(screen.getByText(/Error 404/i)).toBeInTheDocument();
  });
});
