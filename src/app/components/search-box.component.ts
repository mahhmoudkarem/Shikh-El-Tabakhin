import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MenuService } from '../services/menu.service';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-search-box',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="box">
      <app-icon name="search" />
      <span class="sr-only">دوّر على أكلة</span>
      <input type="search" placeholder="دوّر على أكلة… مثلاً: كفتة" [value]="menu.query()"
        (input)="menu.query.set($any($event.target).value)" enterkeyhint="search" />
      @if (menu.query()) {
        <button (click)="menu.query.set('')" aria-label="مسح البحث"><app-icon name="x" [size]="18" /></button>
      }
    </label>
  `,
  styles: `
    .box { display: flex; align-items: center; gap: 10px; height: 54px; background: #fff; border: 1.5px solid var(--line); border-radius: 16px; padding: 0 16px; color: var(--muted); }
    .box:focus-within { border-color: var(--gold); }
    input { flex: 1; border: 0; outline: 0; font: inherit; font-size: 1.05rem; font-weight: 600; background: none; color: var(--ink); min-width: 0; }
    button { width: 34px; height: 34px; border-radius: 50%; background: var(--cream); display: grid; place-items: center; }
  `,
})
export class SearchBoxComponent {
  protected readonly menu = inject(MenuService);
}
