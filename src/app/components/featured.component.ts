import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MenuService } from '../services/menu.service';
import { FoodImageComponent } from './food-image.component';

/** قسم العروض / صواني العزومات — خلفية عنابي وإطار ذهبي */
@Component({
  selector: 'app-featured',
  imports: [FoodImageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (menu.featured(); as cat) {
      <div class="band">
        <div class="container">
          <p class="eyebrow">عروض وصواني العزومات</p>
          <h2>العزومة متكملش من غير شيخ الطباخين</h2>
          <p class="sub">{{ cat.subtitle }}</p>
          <div class="row">
            @for (it of items(); track it.id) {
              <button class="card" [class.big]="!!it.badge" (click)="menu.open(it, cat)">
                <app-food-image class="img" [src]="it.image" [icon]="cat.icon" [alt]="it.name" />
                @if (it.badge) { <span class="badge">{{ it.badge }}</span> }
                <span class="bd">
                  <span class="name">{{ it.name }}</span>
                  <span class="price">{{ it.price }}<small>جنيه</small></span>
                </span>
              </button>
            }
          </div>
          <p class="hint">اضغط على أي صينية عشان تشوف فيها إيه</p>
        </div>
      </div>
    }
  `,
  styles: `
    :host { display: block; padding-top: 30px; }
    .band { background: var(--maroon-x); color: #fff; padding: 30px 0 26px; }
    h2 { font-size: 1.5rem; font-weight: 900; line-height: 1.35; margin-top: 4px; }
    .sub { color: #d9c4ba; font-weight: 600; font-size: .95rem; }
    .row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 18px; }
    .card {
      position: relative; text-align: right; border-radius: var(--radius); overflow: hidden;
      background: rgba(255,255,255,.06); border: 1px solid rgba(212,168,90,.35); display: flex; flex-direction: column;
    }
    .card.big { grid-column: 1 / -1; border: 1.5px solid var(--gold); }
    .img { aspect-ratio: 1; --emoji: 2.4rem; }
    .card.big .img { aspect-ratio: 16 / 9; --emoji: 4rem; }
    .badge { position: absolute; top: 10px; right: 10px; background: var(--gold); color: var(--maroon-x); font-weight: 800; font-size: .8rem; padding: 3px 10px; border-radius: 9px; }
    .bd { padding: 8px 10px 10px; display: flex; flex-direction: column; gap: 2px; }
    .card.big .bd { flex-direction: row; justify-content: space-between; align-items: center; }
    .name { font-weight: 900; font-size: .98rem; line-height: 1.35; }
    .card:not(.big) .price { font-size: 1.1rem; }
    .card.big .name { font-size: 1.35rem; }
    .price { color: var(--gold-l); }
    .hint { margin-top: 14px; color: #c9b4a9; font-size: .9rem; font-weight: 600; text-align: center; }
    @media (min-width: 768px) {
      h2 { font-size: 2.1rem; }
      .row { grid-template-columns: 1.3fr 1fr 1fr 1fr; gap: 18px; }
      .card.big { grid-column: auto; }
      .card.big .img { aspect-ratio: 4 / 3; }
      .card.big .bd { flex-direction: column; align-items: flex-start; }
      .img { aspect-ratio: 4 / 3; --emoji: 3rem; }
      .name { font-size: 1.1rem; }
    }
  `,
})
export class FeaturedComponent {
  protected readonly menu = inject(MenuService);
  /** الصنف المميز (badge) يظهر الأول وبحجم أكبر */
  protected readonly items = computed(() => {
    const items = this.menu.featured()?.items ?? [];
    return [...items.filter((i) => i.badge), ...items.filter((i) => !i.badge)];
  });
}
