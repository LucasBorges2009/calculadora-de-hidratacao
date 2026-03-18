import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hidratacao } from './hidratacao/hidratacao';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Hidratacao],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('avaliacao');
}
