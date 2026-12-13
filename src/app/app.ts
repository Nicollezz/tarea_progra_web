import { Component } from '@angular/core';
import { ICancion } from './interfaces/IMusica';
import { BuscadorMusica } from './buscador-musica/buscador-musica';
import { TarjetaCancion } from './tarjeta-cancion/tarjeta-cancion';
import { ReproductorMusica } from './reproductor-musica/reproductor-musica';

@Component({
  selector: 'app-root',
  imports: [BuscadorMusica, TarjetaCancion, ReproductorMusica],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  filtroTexto: string = '';
  cancionActual: ICancion | null = null;

  canciones: ICancion[] = [
    { id: 1, titulo: 'Blinding Lights', artista: 'The Weeknd', genero: 'Pop', favorita: false },
    { id: 2, titulo: 'In The End', artista: 'Linkin Park', genero: 'Rock', favorita: true },
    { id: 3, titulo: 'Ojitos Lindos', artista: 'Bad Bunny', genero: 'Urbano', favorita: false },
  ];

  get cancionesFiltradas(): ICancion[] {
    const texto = this.filtroTexto.toLowerCase().trim();
    if (!texto) {
      return this.canciones;
    }
    return this.canciones.filter(
      (c) =>
        c.titulo.toLowerCase().includes(texto) ||
        c.artista.toLowerCase().includes(texto)
    );
  }

  seleccionarCancion(cancion: ICancion): void {
    this.cancionActual = cancion;
  }

  alternarFavorita(id: number): void {
    this.canciones = this.canciones.map((c) =>
      c.id === id ? { ...c, favorita: !c.favorita } : c
    );
  }
}