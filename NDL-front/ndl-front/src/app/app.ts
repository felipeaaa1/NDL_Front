import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  menuOpen = signal(false);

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
