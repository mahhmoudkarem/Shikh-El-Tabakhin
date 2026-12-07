import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { MenuCategory, MenuItem } from '../models/menu.models';
import { MenuService } from '../services/menu.service';
import { SpeechService } from '../services/speech.service';
import { FoodImageComponent } from './food-image.component';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-food-card',
  imports: [FoodImageComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="card">
      <button class="main" (click)="menu.open(item(), category())" [attr.aria-label]="item().name + ' — التفاصيل'">
        <app-food-image class="img" [src]="item().image" [icon]="category().icon" [alt]="item().name" />
        <span class="bd">
          <span class="name">{{ item().name }}</span>
          @if (item().description) { <span class="desc">{{ item().description }}</span> }
          @if (item().price != null) {
            <span class="price">{{ item().price }}<small>جنيه</small></span>
          } @else {
            <span class="price ask">اسأل على السعر</span>
          }
        </span>
      </button>
      @if (speech.supported()) {
        <button class="speak" [class.on]="speech.speakingId() === item().id"
          (click)="speech.speak(item().id, speech.priceText(item().name, item().price))"
          [attr.aria-label]="'اسمع ' + item().name">
          <app-icon [name]="speech.speakingId() === item().id ? 'stop' : 'sound'" [size]="20" />
        </button>
      }
    </article>
  `,
  styles: `
    :host { display: block; }
    .card { position: relative; background: #fff; border: 1px solid #ede2d3; border-radius: var(--radius); box-shadow: var(--shadow); overflow: hidden; height: 100%; }
    .main { display: flex; gap: 12px; align-items: center; width: 100%; padding: 10px; text-align: right; height: 100%; }
    .img { width: 104px; height: 96px; border-radius: 14px; flex: none; --emoji: 2.4rem; }
    .bd { display: flex; flex-direction: column; gap: 4px; min-width: 0; flex: 1; padding-left: 44px; }
    .name { font-weight: 900; font-size: 1.12rem; line-height: 1.35; color: var(--ink); }
    .desc { font-size: .85rem; line-height: 1.55; color: #7d6d68; font-weight: 500;
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .speak { position: absolute; left: 10px; bottom: 10px; }
    @media (min-width: 768px) {
      .main { flex-direction: column; align-items: stretch; padding: 0; gap: 0; }
      .img { width: 100%; height: auto; aspect-ratio: 4 / 3; border-radius: 0; --emoji: 3.2rem; }
      .bd { padding: 12px 14px 14px 58px; }
      .speak { bottom: 12px; left: 12px; }
    }
  `,
})
export class FoodCardComponent {
  readonly item = input.required<MenuItem>();
  readonly category = input.required<MenuCategory>();
  protected readonly menu = inject(MenuService);
  protected readonly speech = inject(SpeechService);
}
