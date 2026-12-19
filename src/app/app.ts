import { Component, signal } from '@angular/core';
import { Pokedex } from './pokedex/pokedex';

@Component({
  selector: 'app-root',
  imports: [Pokedex],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('pokedex-app');
}
