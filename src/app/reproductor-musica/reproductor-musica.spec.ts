import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReproductorMusica } from './reproductor-musica';

describe('ReproductorMusica', () => {
  let component: ReproductorMusica;
  let fixture: ComponentFixture<ReproductorMusica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReproductorMusica],
    }).compileComponents();

    fixture = TestBed.createComponent(ReproductorMusica);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
