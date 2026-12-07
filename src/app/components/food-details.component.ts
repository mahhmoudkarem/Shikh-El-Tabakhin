import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { MenuService } from '../services/menu.service';
import { SpeechService } from '../services/speech.service';
import { FoodImageComponent } from './food-image.component';
import { IconComponent } from './icon.component';

const SIDE_ICONS: [string, string][] = [
  ['سلطة', '🥗'], ['طحينة', '🥣'], ['عيش', '🫓'], ['أرز', '🍚'], ['مكرونة', '🍝'],
];

/** تفاصيل الصنف — بتطلع من تحت على الموبايل، وفي النص على الكمبيوتر */
@Component({
  selector: 'app-food-details',
  imports: [FoodImageComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'menu.close()' },
  template: `
    @if (menu.selected(); as s) {
      <div class="backdrop" (click)="menu.close()"></div>
      <section class="sheet" role="dialog" aria-modal="true" [attr.aria-label]="s.item.name">
        <div class="media">
          <app-food-image class="img" [src]="s.item.image" [icon]="s.category.icon" [alt]="s.item.name" />
          <span class="handle"></span>
          <button class="x" (click)="menu.close()" aria-label="قفل"><app-icon name="x" [size]="22" [stroke]="2.6" /></button>
          <span class="cat">{{ s.category.icon }} {{ s.category.name }}</span>
        </div>
        <div class="body">
          <h2>{{ s.item.name }}</h2>
          @if (s.item.price != null) {
            <p class="price big">{{ s.item.price }}<small>جنيه</small></p>
          } @else {
            <p class="price ask">اسأل على السعر</p>
          }
          @if (s.item.description) {
            <h3>فيها إيه؟</h3>
            <p class="desc">{{ s.item.description }}</p>
          }
          @if (sides().length) {
            <h3>بتتقدم مع</h3>
            <div class="sides">
              @for (x of sides(); track x.name) { <span class="side"><i>{{ x.icon }}</i>{{ x.name }}</span> }
            </div>
          }
          <div class="actions">
            @if (speech.supported()) {
              <button class="btn btn-outline" (click)="speech.speak(s.item.id, speech.priceText(s.item.name, s.item.price))">
                <app-icon [name]="speech.speakingId() === s.item.id ? 'stop' : 'sound'" /> اسمع الاسم والسعر
              </button>
            }
            <button class="btn btn-maroon" (click)="menu.close()"><app-icon name="back" /> رجوع للمنيو</button>
          </div>
        </div>
      </section>
    }
  `,
  styles: `
    .backdrop { position: fixed; inset: 0; background: rgba(25, 5, 8, .6); z-index: 90; animation: fade .2s ease; }
    .sheet {
      position: fixed; left: 0; right: 0; bottom: 0; z-index: 91; max-height: 92dvh; overflow-y: auto;
      background: #fff; border-radius: 26px 26px 0 0; animation: up .25s ease;
      padding-bottom: env(safe-area-inset-bottom);
    }
    .media { position: relative; }
    .img { aspect-ratio: 4 / 3; max-height: 46dvh; width: 100%; --emoji: 5.5rem; }
    .handle { position: absolute; top: 10px; left: 50%; translate: -50% 0; width: 46px; height: 5px; border-radius: 3px; background: rgba(255,255,255,.9); }
    .x { position: absolute; top: 14px; left: 14px; width: 46px; height: 46px; border-radius: 50%; background: rgba(255,255,255,.95); display: grid; place-items: center; box-shadow: 0 4px 12px rgba(0,0,0,.15); }
    .cat { position: absolute; top: 16px; right: 16px; background: rgba(38,2,10,.82); color: #fff; font-weight: 700; font-size: .85rem; padding: 4px 12px; border-radius: 10px; }
    .body { padding: 18px 20px 22px; }
    h2 { font-size: 1.6rem; font-weight: 900; line-height: 1.35; }
    .price.big { font-size: 2rem; margin-top: 4px; }
    h3 { font-size: 1rem; font-weight: 900; color: var(--maroon-d); margin-top: 16px; }
    .desc { font-size: 1.05rem; line-height: 1.8; color: #5b4b47; font-weight: 600; }
    .sides { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
    .side { display: inline-flex; align-items: center; gap: 6px; background: var(--cream); border: 1px solid var(--line); border-radius: 12px; padding: 6px 12px; font-weight: 700; }
    .side i { font-style: normal; font-size: 1.2rem; }
    .actions { display: flex; flex-direction: column; gap: 10px; margin-top: 22px; }
    @media (min-width: 768px) {
      .sheet { left: 50%; top: 50%; bottom: auto; right: auto; translate: -50% -50%; width: min(560px, 92vw); border-radius: 24px; animation: fade .2s ease; }
      .handle { display: none; }
      .actions { flex-direction: row-reverse; }
      .actions .btn { flex: 1; }
    }
    @keyframes up { from { transform: translateY(40px); opacity: .4; } to { transform: none; opacity: 1; } }
    @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
  `,
})
export class FoodDetailsComponent {
  protected readonly menu = inject(MenuService);
  protected readonly speech = inject(SpeechService);

  protected readonly sides = computed(() => {
    const s = this.menu.selected();
    if (!s) return [];
    return this.menu.servedWith(s.item, s.category).map((name) => ({
      name,
      icon: SIDE_ICONS.find(([k]) => name.includes(k))?.[1] ?? '✔️',
    }));
  });

  constructor() {
    effect(() => document.body.classList.toggle('no-scroll', !!this.menu.selected()));
  }
}
