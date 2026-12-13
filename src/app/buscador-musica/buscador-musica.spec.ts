import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BuscadorMusica } from './buscador-musica';

describe('BuscadorMusica', () => {
  let component: BuscadorMusica;
  let fixture: ComponentFixture<BuscadorMusica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscadorMusica],
    }).compileComponents();

    fixture = TestBed.createComponent(BuscadorMusica);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
