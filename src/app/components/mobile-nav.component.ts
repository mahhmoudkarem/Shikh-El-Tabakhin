import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UiService } from '../services/ui.service';
import { IconComponent } from './icon.component';
import { NAV_LINKS } from './nav-links';

/** شريط التنقل السفلي — للموبايل والتابلت */
@Component({
  selector: 'app-mobile-nav',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav aria-label="التنقل السريع">
      @for (l of links; track l.id) {
        <button [class.on]="ui.activeSection() === l.id" (click)="ui.scrollTo(l.id)">
          <span class="ic"><app-icon [name]="l.icon" [size]="24" /></span>{{ l.label }}
        </button>
      }
    </nav>
  `,
  styles: `
    nav {
      position: fixed; bottom: 0; left: 0; right: 0; z-index: 60; display: flex; justify-content: space-around;
      background: #fff; border-top: 1px solid #eadfcf; box-shadow: 0 -4px 16px rgba(60, 20, 10, .06);
      padding: 6px 4px calc(6px + env(safe-area-inset-bottom));
    }
    button { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: .78rem; font-weight: 800; color: #94847f; min-height: 54px; }
    .ic { width: 44px; height: 30px; border-radius: 10px; display: grid; place-items: center; }
    button.on { color: var(--maroon); }
    button.on .ic { background: rgba(90, 7, 22, .1); }
    @media (min-width: 1024px) { nav { display: none; } }
  `,
})
export class MobileNavComponent {
  protected readonly ui = inject(UiService);
  protected readonly links = NAV_LINKS;
}
