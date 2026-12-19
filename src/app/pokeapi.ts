import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IPokemonDetalle } from './interfaces/IPokemonDetalle';
import { IPokemons } from './interfaces/IPokemon';

@Injectable({
  providedIn: 'root',
})
export class Pokeapi {
  private urlBase = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  listPokemons(limit = 20, offset = 0) {
    return this.http.get<IPokemons>(`${this.urlBase}/pokemon?limit=${limit}&offset=${offset}`);
  }

  getPokemonDetalle(nameOrId: string | number) {
    return this.http.get<IPokemonDetalle>(`${this.urlBase}/pokemon/${nameOrId}`);
  }
}
