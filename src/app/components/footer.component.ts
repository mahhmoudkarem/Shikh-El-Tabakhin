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
      <div class="dev-credit">
        <p class="container">
          <span class="lbl">تم تطوير الموقع بواسطة</span>
          <span class="who" dir="ltr">
            <a href="https://portfolio-red-iota-53.vercel.app/" target="_blank" rel="noopener noreferrer">Mahmoud Karem</a>
            (<a href="https://fekradigitalagency.vercel.app/" target="_blank" rel="noopener noreferrer">Fekra Digital Agency</a>)
          </span>
          <a class="tel" href="tel:+201554889771" dir="ltr">01554889771</a>
        </p>
      </div>
    </footer>
  `,
  styles: `
    footer { background: #140c0d; color: #cdb9af; margin-top: 34px; padding: 30px 0 calc(var(--nav-h) + 26px); text-align: center; }
    .in { display: flex; flex-direction: column; align-items: center; gap: 8px; }
    img { width: 100px; height: auto; }
    p { font-weight: 600; }
    small { color: #8e7c75; }
    .dev-credit { margin-top: 22px; padding-top: 16px; border-top: 1px solid #2e2324; }
    .dev-credit p { font-size: .82rem; line-height: 1.9; color: #8e7c75; font-weight: 600; }
    .dev-credit p { display: flex; flex-direction: column; align-items: center; gap: 2px; }
    .who { display: block; }
    .dev-credit a { color: var(--gold-l); font-weight: 800; }
    .tel { letter-spacing: .3px; }
    .dev-credit a:hover { color: var(--gold); text-decoration: underline; }
    @media (min-width: 1024px) { footer { padding-bottom: 30px; } }
  `,
})
export class FooterComponent {
  protected readonly r = inject(MenuService).restaurant;
  protected readonly year = new Date().getFullYear();
}
