export interface IPokemonTipoSlot {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface IPokemonDetalle {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
  };
  types: IPokemonTipoSlot[];
}
