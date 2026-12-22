import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';
import { LANGUAGE_STORAGE_KEY } from './context/language';
import { THEME_STORAGE_KEY } from './context/theme';
import { profile } from './data/profile';
import { projects } from './data/projects';

describe('Portfolio App', () => {
  it('starts strictly in Light Mode by default even when system prefers dark', () => {
    const originalMatchMedia = window.matchMedia;
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: query === '(prefers-color-scheme: dark)',
        media: query,
        onchange: null,
        addListener: () => undefined,
        removeListener: () => undefined,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        dispatchEvent: () => false,
      }),
    });

    try {
      render(<App />);
      expect(document.documentElement.classList.contains('dark')).toBe(false);
      expect(screen.getByTestId('theme-toggle')).toHaveAttribute('aria-pressed', 'false');
    } finally {
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: originalMatchMedia,
      });
    }
  });

  it('toggles Light/Dark theme and hydrates stored dark theme from localStorage', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    const themeToggle = screen.getByTestId('theme-toggle');
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    await user.click(themeToggle);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(themeToggle).toHaveAttribute('aria-pressed', 'true');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');

    unmount();

    render(<App />);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(screen.getByTestId('theme-toggle')).toHaveAttribute('aria-pressed', 'true');
  });

  it('renders synchronized profile, experiences, education, certificate, languages, and no phone or IPC Server', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: profile.hero.title['pt-BR'] }),
    ).toBeInTheDocument();

    // Real contact links & location, without personal phone number
    expect(
      screen.getByRole('link', { name: profile.ui.sections.emailLabel['pt-BR'] }),
    ).toHaveAttribute('href', 'mailto:luccasales10@gmail.com');
    expect(screen.getByRole('link', { name: /LinkedIn/i })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/lucca-sales-souza',
    );
    expect(
      within(screen.getByRole('contentinfo')).getByText('Ouro Preto, MG, Brasil'),
    ).toBeInTheDocument();
    expect(screen.queryByText(/98734-1628/)).not.toBeInTheDocument();

    // Positioning: Front-End Web & Native Android
    expect(screen.getByText('Acessibilidade Web')).toBeInTheDocument();
    expect(screen.getByText('Kotlin')).toBeInTheDocument();
    expect(screen.getByText('Android Studio')).toBeInTheDocument();

    // Complete experiences
    expect(screen.getByText(/TerraLAB/i, { selector: 'h3' })).toBeInTheDocument();
    expect(screen.getByText(/Out\. 2026 – Atual/i)).toBeInTheDocument();
    expect(screen.getByText(/Terra Planner · Ouro Preto, MG \(Híbrido\)/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Freelancer em Desenvolvimento Web/i, { selector: 'h3' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Empresa Júnior/i, { selector: 'h3' })).toBeInTheDocument();
    expect(screen.getByText(/1 ano e 6 meses/i)).toBeInTheDocument();

    // Education, Certificate, Languages
    expect(screen.getByText(/Universidade Federal de Ouro Preto \(UFOP\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Junho de 2028/i)).toBeInTheDocument();
    expect(screen.getByText(/Trilha Front-End Moderno e Arquitetura Web/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Ver certificado/i })).toHaveAttribute(
      'href',
      'https://drive.google.com/file/d/1dpJ0fuSvWBLcyqq5OqFfytEuDgwWgPiu/view?usp=sharing',
    );
    expect(screen.getByText('Português')).toBeInTheDocument();
    expect(screen.getByText('Nativo')).toBeInTheDocument();
    expect(screen.getByText('Inglês')).toBeInTheDocument();
    expect(screen.getByText('Fluente')).toBeInTheDocument();

    // Uniform 4 projects (React first), no Featured section, no IPC Server
    expect(projects).toHaveLength(4);
    expect(projects[0]?.slug).toBe('stellar-ui');
    expect(projects[1]?.slug).toBe('escala-de-limpeza');
    expect(screen.queryByText(/Unified Multi-Protocol IPC Server/i)).not.toBeInTheDocument();
    expect(document.getElementById('featured')).toBeNull();

    const projectsSection = document.getElementById('projects');
    expect(projectsSection).not.toBeNull();
    const projectHeadings = within(projectsSection as HTMLElement).getAllByRole('heading', {
      level: 3,
    });
    expect(projectHeadings.map((h) => h.textContent)).toEqual(
      projects.map((project) => project.title['pt-BR']),
    );
    expect(
      within(projectsSection as HTMLElement).getByText('Em desenvolvimento'),
    ).toBeInTheDocument();
  });

  it('opens Projects dropdown in Header, supports Escape/outside close, and navigates to /projects/:slug', async () => {
    const user = userEvent.setup();
    render(<App />);

    const header = screen.getByRole('banner');
    expect(within(header).queryByRole('link', { name: /^Stellar UI$/i })).not.toBeInTheDocument();

    const trigger = screen.getByTestId('projects-dropdown-trigger');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');

    // Open dropdown and close with Escape
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const menu = screen.getByRole('menu', { name: /Projetos/i });
    expect(within(menu).getAllByRole('menuitem')).toHaveLength(4);

    await user.keyboard('{Escape}');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    // Open dropdown and close with outside click
    await user.click(trigger);
    expect(screen.getByRole('menu')).toBeInTheDocument();
    await user.click(screen.getByRole('heading', { level: 1 }));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    // Open dropdown and select Stellar UI
    await user.click(trigger);
    const stellarMenuItem = screen.getByRole('menuitem', {
      name: /Stellar UI — Portal de Documentação/i,
    });
    await user.click(stellarMenuItem);

    expect(window.location.pathname).toBe('/projects/stellar-ui');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Stellar UI — Portal de Documentação' }),
    ).toBeInTheDocument();
    expect(screen.getByText('56')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Live Demo \(Pro\)/i })).toHaveAttribute(
      'href',
      'https://stellar-ui-docs-pro.pages.dev',
    );
    expect(screen.getByRole('link', { name: /GitHub \(Open-Source Lite\)/i })).toHaveAttribute(
      'href',
      'https://github.com/luccasalessouza/stellar-ui-docs',
    );
    expect(screen.getByRole('link', { name: /Edição Pro \(Gumroad\)/i })).toHaveAttribute(
      'href',
      'https://luccasales.gumroad.com/l/stellar-ui-pro',
    );

    // Return to portfolio via back button
    await user.click(screen.getByRole('link', { name: /Voltar ao Portfólio/i }));
    expect(window.location.pathname).toBe('/');
    expect(
      screen.getByRole('heading', { level: 1, name: profile.hero.title['pt-BR'] }),
    ).toBeInTheDocument();
  });

  it('navigates from project card to standardized detail page for CLT optimizer without source link', async () => {
    const user = userEvent.setup();
    render(<App />);

    const cltLink = screen.getByRole('link', {
      name: /Otimizador de Escalas CLT \(Nurse Rostering Problem\)/i,
    });
    await user.click(cltLink);

    expect(window.location.pathname).toBe('/projects/otimizador-escalas-clt');
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Otimizador de Escalas CLT (Nurse Rostering Problem)',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Problema & Contexto/i)).toBeInTheDocument();
    expect(screen.getByText(/Arquitetura & Decisões Técnicas/i)).toBeInTheDocument();
    expect(
      screen.getByText(
        /Código restrito — artigo técnico disponível mediante solicitação \/ em breve/i,
      ),
    ).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /GitHub \(Open-Source/i })).not.toBeInTheDocument();
  });

  it('redirects unknown routes to Home and switches language between PT-BR and EN', async () => {
    const user = userEvent.setup();
    window.history.pushState({}, '', '/projects/slug-inexistente');
    render(<App />);

    expect(window.location.pathname).toBe('/');
    expect(
      screen.getByRole('heading', { level: 1, name: profile.hero.title['pt-BR'] }),
    ).toBeInTheDocument();

    await user.click(screen.getByTestId('language-toggle'));
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en');
    expect(
      screen.getByRole('heading', { level: 1, name: profile.hero.title.en }),
    ).toBeInTheDocument();
    expect(screen.getByText('In Progress')).toBeInTheDocument();
    expect(screen.getByText('Web Accessibility')).toBeInTheDocument();
  });
});
