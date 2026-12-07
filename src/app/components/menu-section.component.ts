import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MenuCategory } from '../models/menu.models';
import { FoodCardComponent } from './food-card.component';

@Component({
  selector: 'app-menu-section',
  imports: [FoodCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="head">
      <h2 class="sec-title"><span class="ic" aria-hidden="true">{{ category().icon }}</span>{{ category().name }}</h2>
      @if (category().subtitle) { <p class="sec-sub">{{ category().subtitle }}</p> }
    </header>
    <div class="list">
      @for (it of category().items; track it.id) {
        <app-food-card [item]="it" [category]="category()" />
      }
    </div>
  `,
  styles: `
    :host { display: block; padding-top: 26px; }
    .head { margin-bottom: 12px; padding-bottom: 10px; border-bottom: 2px solid var(--line); position: relative; }
    .head::after { content: ''; position: absolute; bottom: -2px; right: 0; width: 70px; height: 2px; background: var(--gold); }
    .list { display: grid; gap: 10px; }
    @media (min-width: 768px) { .list { grid-template-columns: repeat(3, 1fr); gap: 16px; } }
    @media (min-width: 1100px) { .list { grid-template-columns: repeat(4, 1fr); } }
  `,
})
export class MenuSectionComponent {
  readonly category = input.required<MenuCategory>();
}
