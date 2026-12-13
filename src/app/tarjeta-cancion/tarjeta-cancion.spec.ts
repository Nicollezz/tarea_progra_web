import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TarjetaCancion } from './tarjeta-cancion';

describe('TarjetaCancion', () => {
  let component: TarjetaCancion;
  let fixture: ComponentFixture<TarjetaCancion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaCancion],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaCancion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
