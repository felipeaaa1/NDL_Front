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

});
