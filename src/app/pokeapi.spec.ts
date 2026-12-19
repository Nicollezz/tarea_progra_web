import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { Pokeapi } from './pokeapi';

describe('Pokeapi', () => {
  let service: Pokeapi;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Pokeapi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
