import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MenuService } from '../services/menu.service';
import { UiService } from '../services/ui.service';
import { IconComponent } from './icon.component';
import { NAV_LINKS } from './nav-links';

@Component({
  selector: 'app-header',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="bar">
      <div class="container inner">
        <button class="brand" (click)="ui.scrollTo('home')" aria-label="الرئيسية">
          <img src="/images/brand/hat_white.png" alt="" width="44" height="28" />
          <span class="txt"><b>{{ r.name }}</b><small>{{ r.kind }}</small></span>
        </button>

        <nav class="links" aria-label="التنقل">
          @for (l of links; track l.id) {
            <button [class.on]="ui.activeSection() === l.id" (click)="ui.scrollTo(l.id)">{{ l.label }}</button>
          }
        </nav>

        <div class="actions">
          <button class="act" [class.on]="ui.bigText()" (click)="ui.toggleText()"
            [attr.aria-pressed]="ui.bigText()" aria-label="تكبير الخط">
            <app-icon name="text" [size]="22" /><span>{{ ui.bigText() ? 'تصغير' : 'تكبير' }}</span>
          </button>
          <a class="act call" [href]="'tel:' + r.phones[0]" aria-label="اتصل بينا">
            <app-icon name="phone" [size]="21" /><span>اتصل</span>
          </a>
        </div>
      </div>
    </header>
  `,
  styles: `
    :host { position: sticky; top: 0; z-index: 50; display: block; }
    .bar { background: var(--maroon-d); color: #fff; box-shadow: 0 2px 14px rgba(20, 0, 5, .25); }
    .inner { height: var(--header-h); display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .brand { display: flex; align-items: center; gap: 10px; text-align: right; }
    .brand img { height: 30px; width: auto; }
    .txt { display: flex; flex-direction: column; line-height: 1.15; }
    .txt b { font-size: 1.15rem; font-weight: 900; }
    .txt small { font-size: .72rem; color: var(--gold-l); font-weight: 600; }
    .links { display: none; gap: 26px; font-weight: 700; color: #e9dad3; }
    .links button { padding: 6px 0; border-bottom: 2.5px solid transparent; }
    .links button.on { color: #fff; border-color: var(--gold); }
    .actions { display: flex; gap: 8px; }
    .act {
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      min-width: 52px; height: 48px; border-radius: 14px; padding: 2px 8px;
      background: rgba(255, 255, 255, .1); font-size: .68rem; font-weight: 700; line-height: 1.1; gap: 1px;
    }
    .act.on { background: var(--gold); color: var(--maroon-x); }
    .act.call { background: var(--gold); color: var(--maroon-x); }
    @media (min-width: 1024px) {
      .links { display: flex; }
      .act { flex-direction: row; gap: 6px; font-size: .9rem; padding: 0 14px; }
    }
  `,
})
export class HeaderComponent {
  protected readonly ui = inject(UiService);
  protected readonly r = inject(MenuService).restaurant;
  protected readonly links = NAV_LINKS;
}
