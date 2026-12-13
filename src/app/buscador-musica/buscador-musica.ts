import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-buscador-musica',
  imports: [],
  templateUrl: './buscador-musica.html',
  styleUrl: './buscador-musica.css',
})
export class BuscadorMusica {
  texto: string = '';
  @Output() alBuscar = new EventEmitter<string>();

  buscar(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.texto = input.value;
    this.alBuscar.emit(this.texto);
  }
}