import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the profile photo with an accessible description', () => {
    const image = fixture.nativeElement.querySelector('.portrait img') as HTMLImageElement | null;

    expect(image?.getAttribute('src')).toBe('profile.jpeg');
    expect(image?.alt).toBe('Adelita Duanra Arnaud, farmacêutica');
  });

  it('shows the updated introduction without a pending photo notice', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.hero .eyebrow')?.textContent).toContain('Saúde Integrativa');
    expect(element.querySelector('.hero__description')?.textContent)
      .toContain('Atendimento farmacêutico integrativo individualizado, presencial em Fortaleza-CE e também remoto.');
    expect(element.querySelector('.portrait figcaption')).toBeNull();
    expect(element.textContent).not.toContain('Foto pendente de aprovação profissional');
  });

});
