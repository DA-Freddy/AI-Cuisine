import { Component } from '@angular/core';

@Component({
  selector: 'app-generate-recipe',
  imports: [],
  templateUrl: './generate-recipe.html',
  styleUrl: './generate-recipe.scss',
})
export class GenerateRecipe {
  isOpen = false;
  selected = 'gram';

  units = ['piece', 'ml', 'gram'];

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  select(unit: string, event: MouseEvent) {
    event.stopPropagation();
    this.selected = unit;
    this.isOpen = false;
  }
}
