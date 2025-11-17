import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GenerateRecipe } from './generate-recipe/generate-recipe';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GenerateRecipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ai-cuisine');
}
