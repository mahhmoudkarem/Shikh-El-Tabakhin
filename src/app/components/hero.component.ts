import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MenuService } from '../services/menu.service';
import { UiService } from '../services/ui.service';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-hero',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="hero" [style.background-image]="r.heroImage ? 'url(' + r.heroImage + ')' : null"
      [class.has-img]="!!r.heroImage">
      @if (!r.heroImage) {
        <img class="wm" src="/images/brand/hat_white.png" alt="" aria-hidden="true" />
      }
      <div class="container in">
        <img class="logo" src="/images/brand/logo_white.png" alt="شيخ الطباخين" width="150" height="125" />
        <p class="eyebrow">{{ r.kind }} من الزمن الجميل</p>
        <h1>
          @for (line of headline; track $index) { <span class="ln">{{ line }}</span> }
        </h1>
        <p class="sub">لحوم من مزارعنا.. وتحت إشراف طبي متخصص</p>
        <div class="btns">
          <button class="btn btn-gold" (click)="ui.scrollTo('categories')">
            <app-icon name="menu" /> شوف المنيو
          </button>
          <a class="btn btn-ghost" [href]="'tel:' + r.phones[0]"><app-icon name="phone" /> اتصل بينا</a>
        </div>
      </div>
    </div>
    <div class="container">
      <div class="hours">
        <span class="dot"></span>
        <app-icon name="clock" [size]="20" />
        <b>مواعيد العمل:</b> <span>{{ r.hours }}</span>
      </div>
    </div>
  `,
  styles: `
    :host { display: block; }
    .hero {
      position: relative; overflow: hidden; color: #fff; background: var(--maroon-x) center / cover no-repeat;
      background-image: radial-gradient(circle at 85% 10%, #6b0b1d 0%, var(--maroon-d) 45%, var(--maroon-x) 100%);
    }
    .hero.has-img::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(38,2,10,.25), rgba(30,2,8,.92)); }
    .wm { position: absolute; left: -60px; bottom: -40px; width: 300px; opacity: .045; pointer-events: none; }
    .in { position: relative; z-index: 2; padding-top: 28px; padding-bottom: 34px; }
    .logo { width: 128px; height: auto; display: block; margin-bottom: 14px; }
    h1 .ln { display: block; }
    h1 { font-size: 2rem; line-height: 1.3; font-weight: 900; margin: 6px 0; }
    .sub { color: #f0e0d7; font-size: 1rem; font-weight: 500; }
    .btns { display: flex; gap: 10px; margin-top: 20px; flex-wrap: wrap; }
    .btns .btn { flex: 1 1 140px; }
    .hours {
      margin-top: -18px; position: relative; z-index: 3;
      display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
      background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 12px 16px;
      box-shadow: var(--shadow); color: #5b4b47; font-weight: 600; font-size: .95rem;
    }
    .hours b { color: var(--maroon-d); }
    .hours app-icon { color: var(--maroon); }
    .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--green); box-shadow: 0 0 0 4px rgba(46,158,91,.15); }
    @media (min-width: 768px) {
      .in { padding-top: 56px; padding-bottom: 70px; max-width: 1180px; }
      h1 { font-size: 3rem; max-width: 640px; }
      .sub { font-size: 1.15rem; }
      .btns .btn { flex: 0 0 auto; min-width: 190px; }
      .hours { max-width: 520px; }
      .wm { width: 520px; left: 4%; bottom: -80px; }
    }
  `,
})
export class HeroComponent {
  protected readonly ui = inject(UiService);
  protected readonly r = inject(MenuService).restaurant;
  /** العنوان على سطرين عند ".." */
  protected readonly headline = this.r.headline.split(/(?<=\.\.)\s*/);
}
