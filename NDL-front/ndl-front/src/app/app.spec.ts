import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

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
    expect(compiled.querySelector('app-home h2')?.textContent).toContain('Página inicial');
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

    for (const path of ['/', '/sobre', '/metodo', '/loja', '/consultas', '/servicos', '/formacao']) {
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
    const link = compiled.querySelector<HTMLAnchorElement>('nav a[href="/sobre"]');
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
    const link = compiled.querySelector<HTMLAnchorElement>('nav a[href="/sobre"]');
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
    const internalLink = links?.querySelector<HTMLAnchorElement>('a[href="/sobre"]');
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
    const paths = ['/', '/sobre', '/metodo', '/loja', '/consultas', '/servicos', '/formacao'];

    fixture.detectChanges();

    for (const path of paths) {
      await router.navigateByUrl(path);
      await fixture.whenStable();
      fixture.detectChanges();

      const activeLinks = fixture.nativeElement.querySelectorAll('nav a[aria-current="page"]') as NodeListOf<HTMLAnchorElement>;
      expect(activeLinks.length).toBe(1);
      expect(activeLinks[0].getAttribute('href')).toBe(path);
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
});
