import { Component, Input } from '@angular/core';
import { ICancion } from '../interfaces/IMusica';

@Component({
  selector: 'app-reproductor-musica',
  imports: [],
  templateUrl: './reproductor-musica.html',
  styleUrl: './reproductor-musica.css',
})
export class ReproductorMusica {
  @Input() cancionActual: ICancion | null = null;
  pausada: boolean = false;

  cambiarPausa(): void {
    this.pausada = !this.pausada;
  }
}