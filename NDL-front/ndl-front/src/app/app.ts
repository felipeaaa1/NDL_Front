import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { DnaBackground } from './shared/dna-background';

const portfolioSections = ['inicio', 'sobre', 'formacao', 'servicos', 'metodo', 'consultas'] as const;
type PortfolioSection = typeof portfolioSections[number];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, DnaBackground],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private readonly router = inject(Router);
  private readonly element: ElementRef<HTMLElement> = inject(ElementRef);
  readonly activeSection = signal<PortfolioSection>('inicio');
  menuOpen = signal(false);

  constructor() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      takeUntilDestroyed()
    ).subscribe(() => {
      const url = this.router.parseUrl(this.router.url);
      if (url.root.children['primary']?.segments.length) return;
      const fragment = portfolioSections.find(section => section === url.fragment);
      this.activeSection.set(fragment ?? 'inicio');
    });
  }

  currentPortfolioItem(section: PortfolioSection): 'location' | 'page' | null {
    const path = this.router.parseUrl(this.router.url).root.children['primary']?.segments[0]?.path;
    if (!path) return this.activeSection() === section ? 'location' : null;
    return path === section ? 'page' : null;
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  updateActiveSection() {
    if (this.router.parseUrl(this.router.url).root.children['primary']?.segments.length) return;
    const view = this.element.nativeElement.ownerDocument.defaultView;
    if (!view) return;

    const threshold = view.innerHeight * 0.3;
    let active: PortfolioSection = 'inicio';
    for (const section of portfolioSections) {
      const element = this.element.nativeElement.querySelector<HTMLElement>(`#${section}`);
      if (element && element.getBoundingClientRect().top <= threshold) active = section;
    }
    this.activeSection.set(active);
  }

  toggleMenu() {
    this.menuOpen.update(open => !open);
  }

  closeMenu(event: MouseEvent, menuButton: HTMLButtonElement) {
    if (!this.menuOpen() || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }

    const document = menuButton.ownerDocument;
    if (document.activeElement === event.currentTarget &&
        document.defaultView?.getComputedStyle(menuButton).display !== 'none') {
      menuButton.focus();
    }
    this.menuOpen.set(false);
  }
}
