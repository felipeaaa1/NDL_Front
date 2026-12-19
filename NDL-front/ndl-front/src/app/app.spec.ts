import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';

import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render Home inside the main content on the root route', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    fixture.detectChanges();
    await router.navigateByUrl('/');
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('main')).not.toBeNull();
    expect(compiled.querySelector('app-home h1')?.textContent).toContain('Adelita Duanra');
  });

  it('should render the local shop placeholder on the shop route', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    fixture.detectChanges();
    await router.navigateByUrl('/loja');
    await fixture.whenStable();
    fixture.detectChanges();

    const shop = (fixture.nativeElement as HTMLElement).querySelector('app-shop');
    expect(shop?.querySelector('h1')?.textContent).toContain('Loja');
    expect(shop?.textContent).toContain('Esta página está em construção.');
  });

  it('should show portfolio sections and link cards to their anchors', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    await router.navigateByUrl('/');
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-home figcaption')).toBeNull();
    expect(compiled.querySelector('app-home .portrait img')?.getAttribute('src')).toBe('profile.jpeg');

    const formationLink = compiled.querySelector<HTMLAnchorElement>('app-home a[href="/#formacao"]');
    if (!formationLink) throw new Error('Formation link is missing');
    formationLink.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(router.url).toBe('/#formacao');
    expect(compiled.querySelector('#formacao app-training')?.textContent).toContain('Imunologia Básica e Aplicada');
    expect(compiled.querySelector('#servicos app-services')?.textContent).toContain('Consulta: R$ 350,00 por 90 minutos.');
    expect(compiled.querySelector('#metodo app-method')?.textContent).toContain('detalhes do método estão em definição');
    expect(compiled.querySelector('#consultas app-appointments table')).not.toBeNull();

    await router.navigateByUrl('/formacao');
    await fixture.whenStable();
    fixture.detectChanges();
    expect(compiled.querySelector('app-training h1')?.textContent).toContain('Formação');
    await router.navigateByUrl('/servicos');
    await fixture.whenStable();
    fixture.detectChanges();
    expect(compiled.querySelector('app-services')?.textContent).toContain('Consulta: R$ 350,00 por 90 minutos.');

    await router.navigateByUrl('/metodo');
    await fixture.whenStable();
    fixture.detectChanges();
    expect(compiled.querySelector('app-method')?.textContent).toContain('detalhes do método estão em definição');

    await router.navigateByUrl('/consultas');
    await fixture.whenStable();
    fixture.detectChanges();
    expect(compiled.querySelector('app-appointments h1')?.textContent).toContain('Consultas');
    expect(compiled.querySelector('app-appointments table')).not.toBeNull();
  });

  it('should open and close the navigation menu', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector<HTMLButtonElement>('button[aria-label="Menu de navegação"]');
    const links = compiled.querySelector<HTMLElement>('#navigation-links');
    if (!button || !links) throw new Error('Navigation menu controls are missing');

    expect(button.getAttribute('aria-controls')).toBe(links.id);
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(links.classList.contains('open')).toBe(false);

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(links.classList.contains('open')).toBe(true);

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(links.classList.contains('open')).toBe(false);
  });

  it('should close and reopen the menu after activating each internal route, including the current route', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    await router.navigateByUrl('/');
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector<HTMLButtonElement>('button[aria-label="Menu de navegação"]');
    const links = compiled.querySelector<HTMLElement>('#navigation-links');
    if (!button || !links) throw new Error('Navigation menu controls are missing');

    for (const path of ['/#inicio', '/#sobre', '/#formacao', '/#servicos', '/#metodo', '/#consultas', '/loja']) {
      const link = links.querySelector<HTMLAnchorElement>(`a[href="${path}"]`);
      if (!link) throw new Error(`Navigation link is missing: ${path}`);

      button.click();
      fixture.detectChanges();
      expect(button.getAttribute('aria-expanded')).toBe('true');
      expect(links.classList.contains('open')).toBe(true);

      link.click();
      await fixture.whenStable();
      fixture.detectChanges();
      expect(router.url).toBe(path);
      expect(button.getAttribute('aria-expanded')).toBe('false');
      expect(links.classList.contains('open')).toBe(false);
    }

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(links.classList.contains('open')).toBe(true);
  });

  it('should return focus to the visible menu button when a focused internal link is activated', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector<HTMLButtonElement>('button[aria-label="Menu de navegação"]');
    const link = compiled.querySelector<HTMLAnchorElement>('nav a[href="/#sobre"]');
    if (!button || !link) throw new Error('Navigation menu controls are missing');

    button.style.display = 'block';
    button.click();
    fixture.detectChanges();
    link.focus();
    expect(document.activeElement).toBe(link);

    link.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(document.activeElement).toBe(button);
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('should not move focus to the hidden menu button on desktop', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector<HTMLButtonElement>('button[aria-label="Menu de navegação"]');
    const link = compiled.querySelector<HTMLAnchorElement>('nav a[href="/#sobre"]');
    if (!button || !link) throw new Error('Navigation menu controls are missing');

    button.style.display = 'none';
    fixture.componentInstance.menuOpen.set(true);
    fixture.detectChanges();
    link.focus();
    link.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(document.activeElement).toBe(link);
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('should leave the menu open for modified internal clicks and external links', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    await router.navigateByUrl('/');
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector<HTMLButtonElement>('button[aria-label="Menu de navegação"]');
    const links = compiled.querySelector<HTMLElement>('#navigation-links');
    const internalLink = links?.querySelector<HTMLAnchorElement>('a[href="/#sobre"]');
    if (!button || !links || !internalLink) throw new Error('Navigation menu controls are missing');

    button.click();
    fixture.detectChanges();
    internalLink.addEventListener('click', event => event.preventDefault());
    for (const modifier of [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }]) {
      internalLink.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ...modifier }));
      fixture.detectChanges();
      expect(button.getAttribute('aria-expanded')).toBe('true');
      expect(links.classList.contains('open')).toBe(true);
      expect(router.url).toBe('/');
    }

    for (const label of ['Instagram', 'WhatsApp']) {
      const externalLink = links.querySelector<HTMLAnchorElement>(`a[aria-label="${label}"]`);
      if (!externalLink) throw new Error(`External link is missing: ${label}`);
      externalLink.addEventListener('click', event => event.preventDefault());
      externalLink.click();
      fixture.detectChanges();
      expect(button.getAttribute('aria-expanded')).toBe('true');
      expect(links.classList.contains('open')).toBe(true);
    }
  });

  it('should provide accessible social contact links', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('a[aria-label="Instagram"]')?.getAttribute('href'))
      .toBe('https://www.instagram.com/dra.adelitaduanra/');
    const whatsappLink = compiled.querySelector<HTMLAnchorElement>('a[aria-label="WhatsApp"]');
    expect(whatsappLink).not.toBeNull();
    if (!whatsappLink) throw new Error('WhatsApp link is missing');
    const whatsappUrl = new URL(whatsappLink.href);
    expect(whatsappUrl.origin + whatsappUrl.pathname).toBe('https://wa.me/558596143575');
    expect(whatsappUrl.searchParams.get('text'))
      .toBe('Olá, Adelita! Gostaria de saber mais sobre atendimento humanizado.');
    expect(compiled.querySelector('nav a[href="/contatos"]')).toBeNull();
  });

  it('should mark only the current navigation link as active', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const paths = [
      { url: '/', href: '/#inicio' },
      ...['sobre', 'formacao', 'servicos', 'metodo', 'consultas'].map(section => ({
        url: `/${section}`, href: `/#${section}`
      })),
      { url: '/loja', href: '/loja' },
    ];

    fixture.detectChanges();

    for (const { url, href } of paths) {
      await router.navigateByUrl(url);
      await fixture.whenStable();
      fixture.detectChanges();

      const activeLinks = fixture.nativeElement.querySelectorAll('nav a[aria-current]') as NodeListOf<HTMLAnchorElement>;
      expect(activeLinks.length).toBe(1);
      expect(activeLinks[0].getAttribute('href')).toBe(href);
      expect(activeLinks[0].classList.contains('active')).toBe(true);
    }

    await router.navigateByUrl('/contatos');
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-contacts h2')?.textContent).toContain('Contatos');

    await router.navigateByUrl('/unknown');
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('nav a[aria-current="page"]')).toBeNull();
    expect(fixture.nativeElement.querySelector('app-not-found h2')?.textContent).toContain('Página não encontrada');
  });

  it('should update the active menu item while scrolling in either direction', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    await router.navigateByUrl('/');
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const sections = ['inicio', 'sobre', 'formacao', 'servicos', 'metodo', 'consultas'];
    let position = 0;
    sections.forEach((section, index) => {
      const element = compiled.querySelector<HTMLElement>(`#${section}`);
      if (!element) throw new Error(`Portfolio section is missing: ${section}`);
      vi.spyOn(element, 'getBoundingClientRect')
        .mockImplementation(() => new DOMRect(0, (index - position) * 2000, 100, 100));
    });

    for (position of [0, 1, 2, 3, 4, 5, 2, 0]) {
      window.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();
      const activeLinks = compiled.querySelectorAll<HTMLAnchorElement>('nav a[aria-current]');
      expect(activeLinks.length).toBe(1);
      expect(activeLinks[0].getAttribute('href')).toBe(`/#${sections[position]}`);
      expect(activeLinks[0].getAttribute('aria-current')).toBe('location');
    }

    await router.navigateByUrl('/loja');
    await fixture.whenStable();
    window.dispatchEvent(new Event('scroll'));
    fixture.detectChanges();
    expect(compiled.querySelector('nav a[aria-current]')?.getAttribute('href')).toBe('/loja');
  });
});
