import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ICancion } from '../interfaces/IMusica';

@Component({
  selector: 'app-tarjeta-cancion',
  imports: [],
  templateUrl: './tarjeta-cancion.html',
  styleUrl: './tarjeta-cancion.css',
})
export class TarjetaCancion {
  @Input({ required: true }) cancion!: ICancion;
  @Output() alSeleccionar = new EventEmitter<ICancion>();
  @Output() alFavorito = new EventEmitter<number>();

  seleccionar(): void {
    this.alSeleccionar.emit(this.cancion);
  }

  marcarFavorito(): void {
    this.alFavorito.emit(this.cancion.id);
  }
}