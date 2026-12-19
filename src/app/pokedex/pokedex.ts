import { Component, OnInit, signal } from '@angular/core';
import { IPokemonDetalle } from '../interfaces/IPokemonDetalle';
import { IPokemons } from '../interfaces/IPokemon';
import { Pokeapi } from '../pokeapi';

@Component({
  selector: 'app-pokedex',
  imports: [],
  templateUrl: './pokedex.html',
  styleUrl: './pokedex.css',
})
export class Pokedex implements OnInit {
  listadoPokemons = signal<IPokemons | undefined>(undefined);
  pokemonSeleccionado = signal<IPokemonDetalle | undefined>(undefined);
  offset = signal<number>(0);
  limit = 20;

  constructor(public pokeapi: Pokeapi) {}

  ngOnInit(): void {
    this.cargarPokemons(this.offset());
  }

  cargarPokemons(nuevoOffset: number): void {
    const offsetSeguro = Math.max(0, nuevoOffset);
    this.offset.set(offsetSeguro);

    this.pokeapi.listPokemons(this.limit, offsetSeguro).subscribe((data: IPokemons) => {
      this.listadoPokemons.set(data);
    });
  }

  paginaSiguiente(): void {
    if (this.listadoPokemons()?.next) {
      this.cargarPokemons(this.offset() + this.limit);
    }
  }

  paginaAnterior(): void {
    if (this.listadoPokemons()?.previous) {
      this.cargarPokemons(this.offset() - this.limit);
    }
  }

  verDetalle(nombre: string): void {
    this.pokeapi.getPokemonDetalle(nombre).subscribe((detalle: IPokemonDetalle) => {
      this.pokemonSeleccionado.set(detalle);
    });
  }
}
