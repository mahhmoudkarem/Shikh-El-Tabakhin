import { ChangeDetectionStrategy, Component, ElementRef, effect, inject, viewChildren } from '@angular/core';
import { MenuService } from '../services/menu.service';
import { UiService } from '../services/ui.service';

/** شريط الأقسام الثابت فوق المنيو */
@Component({
  selector: 'app-category-nav',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="bar" aria-label="أقسام المنيو">
      <div class="container chips">
        @for (c of menu.visibleCategories(); track c.id) {
          <button #chip class="chip" [class.on]="ui.activeCategory() === c.id" [attr.data-id]="c.id"
            (click)="go(c.id)">
            <span class="ic" aria-hidden="true">{{ c.icon }}</span>{{ c.name }}
          </button>
        }
      </div>
    </nav>
  `,
  styles: `
    :host { position: sticky; top: var(--header-h); z-index: 40; display: block; }
    .bar { background: rgba(247, 239, 227, .96); backdrop-filter: blur(8px); border-bottom: 1px solid var(--line); }
    .chips { display: flex; gap: 8px; overflow-x: auto; padding-top: 10px; padding-bottom: 10px; scrollbar-width: none; scroll-behavior: smooth; }
    .chips::-webkit-scrollbar { display: none; }
    .chip {
      flex: none; display: inline-flex; align-items: center; gap: 6px; height: 46px; padding: 0 16px;
      border-radius: 14px; background: #fff; border: 1px solid var(--line); font-weight: 800; font-size: 1rem; color: #4a3a37;
    }
    .chip .ic { font-size: 1.25rem; }
    .chip.on { background: var(--maroon); border-color: var(--maroon); color: #fff; }
  `,
})
export class CategoryNavComponent {
  protected readonly menu = inject(MenuService);
  protected readonly ui = inject(UiService);
  private readonly chips = viewChildren<ElementRef<HTMLElement>>('chip');

  constructor() {
    // خلي الزرار النشط ظاهر في الشريط
    effect(() => {
      const id = this.ui.activeCategory();
      const el = this.chips().find((c) => c.nativeElement.dataset['id'] === id)?.nativeElement;
      const box = el?.parentElement;
      if (!el || !box) return;
      // تحريك الشريط أفقياً بس — من غير ما نوقف سكرول الصفحة
      const e = el.getBoundingClientRect();
      const b = box.getBoundingClientRect();
      box.scrollBy({ left: e.left + e.width / 2 - (b.left + b.width / 2), behavior: 'smooth' });
    });
  }

  go(id: string) {
    this.ui.activeCategory.set(id);
    this.ui.scrollTo('cat-' + id);
  }
}
