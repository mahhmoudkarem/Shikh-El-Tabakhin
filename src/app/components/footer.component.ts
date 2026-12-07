import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MenuService } from '../services/menu.service';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer>
      <div class="container in">
        <img src="/images/brand/logo_gold.png" alt="شيخ الطباخين" width="110" height="92" />
        <p>{{ r.kind }} من الزمن الجميل — {{ r.tagline }}</p>
        <small>© {{ year }} {{ r.name }}. جميع الحقوق محفوظة.</small>
      </div>
    </footer>
  `,
  styles: `
    footer { background: #140c0d; color: #cdb9af; margin-top: 34px; padding: 30px 0 calc(var(--nav-h) + 26px); text-align: center; }
    .in { display: flex; flex-direction: column; align-items: center; gap: 8px; }
    img { width: 100px; height: auto; }
    p { font-weight: 600; }
    small { color: #8e7c75; }
    @media (min-width: 1024px) { footer { padding-bottom: 30px; } }
  `,
})
export class FooterComponent {
  protected readonly r = inject(MenuService).restaurant;
  protected readonly year = new Date().getFullYear();
}
