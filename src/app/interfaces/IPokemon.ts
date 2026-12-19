import { IPokemonDetalle } from './IPokemonDetalle';

export interface IPokemons {
  count: number;
  next: string | null;
  previous: string | null;
  results: IPokemonDetalle[];
}
