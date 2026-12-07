import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MenuService } from '../services/menu.service';
import { UiService } from '../services/ui.service';
import { FoodImageComponent } from './food-image.component';

/** شبكة الأقسام الكبيرة — أسهل طريقة يختار بيها العميل */
@Component({
  selector: 'app-category-grid',
  imports: [FoodImageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container">
      <h2 class="sec-title"><span class="ic">👇</span> اختار القسم</h2>
      <p class="sec-sub">اضغط على الصورة وهتوصل للأكل على طول</p>
      <div class="grid">
        @for (c of menu.categories(); track c.id) {
          <button class="tile" (click)="ui.scrollTo('cat-' + c.id)">
            <app-food-image class="img" [src]="c.image" [icon]="c.icon" [alt]="c.name" />
            <span class="name">{{ c.name }}</span>
            <span class="count">{{ c.items.length }} صنف</span>
          </button>
        }
      </div>
    </div>
  `,
  styles: `
    :host { display: block; padding: 30px 0 8px; }
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-top: 14px; }
    .tile {
      background: #fff; border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden;
      display: flex; flex-direction: column; align-items: stretch; text-align: center; box-shadow: var(--shadow);
      transition: transform .12s;
    }
    .tile:active { transform: scale(.97); }
    .img { aspect-ratio: 4 / 3; --emoji: 3.4rem; }
    .name { font-weight: 900; font-size: 1.15rem; color: var(--maroon-d); padding: 8px 8px 0; line-height: 1.35; }
    .count { font-size: .8rem; font-weight: 700; color: var(--muted); padding-bottom: 10px; }
    @media (min-width: 640px) { .grid { grid-template-columns: repeat(3, 1fr); gap: 16px; } }
    @media (min-width: 1024px) { .grid { grid-template-columns: repeat(5, 1fr); } }
  `,
})
export class CategoryGridComponent {
  protected readonly menu = inject(MenuService);
  protected readonly ui = inject(UiService);
}
