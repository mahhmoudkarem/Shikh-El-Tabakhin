import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MenuService } from '../services/menu.service';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-restaurant-info',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container">
      <h2 class="sec-title"><span class="ic">📍</span> زورونا أو كلمونا</h2>
      <div class="grid">
        <div class="box">
          <div class="row"><app-icon name="pin" /><div><b>العنوان</b><p>{{ r.address }}</p></div></div>
          <a class="btn btn-maroon full" [href]="mapsUrl()" target="_blank" rel="noopener">
            <app-icon name="map" /> افتح الخريطة
          </a>
        </div>
        <div class="box">
          <div class="row"><app-icon name="phone" /><div><b>للطلبات والدليفري</b><p>اضغط على الرقم للاتصال</p></div></div>
          <div class="phones">
            @for (p of r.phones; track p) {
              <a class="phone" [href]="'tel:' + p"><app-icon name="phone" [size]="18" /><span dir="ltr">{{ p }}</span></a>
            }
          </div>
        </div>
        <div class="box">
          <div class="row"><app-icon name="clock" /><div><b>مواعيد العمل</b><p>{{ r.hours }}</p></div></div>
          @if (socials().length) {
            <div class="row soc-row"><b>تابعونا</b>
              <div class="socials">
                @for (s of socials(); track s.name) {
                  <a [href]="s.url" target="_blank" rel="noopener" [attr.aria-label]="s.label"><app-icon [name]="s.name" /></a>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: `
    :host { display: block; padding: 34px 0 10px; }
    .grid { display: grid; gap: 12px; margin-top: 14px; }
    .box { background: #fff; border: 1px solid var(--line); border-radius: var(--radius); padding: 16px; box-shadow: var(--shadow); }
    .row { display: flex; gap: 12px; align-items: flex-start; }
    .row > app-icon { color: var(--maroon); margin-top: 4px; }
    .row b { font-size: 1.05rem; font-weight: 900; }
    .row p { color: #5b4b47; font-weight: 600; }
    .full { width: 100%; margin-top: 14px; }
    .phones { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px; }
    .phone { display: flex; align-items: center; justify-content: center; gap: 6px; min-height: 50px; border-radius: 14px; background: var(--cream); border: 1px solid var(--line); font-weight: 800; font-size: 1.02rem; color: var(--maroon-d); }
    .soc-row { margin-top: 14px; padding-top: 14px; border-top: 1px dashed var(--line); align-items: center; justify-content: space-between; }
    .socials { display: flex; gap: 8px; }
    .socials a { width: 46px; height: 46px; border-radius: 14px; border: 1.5px solid var(--line); display: grid; place-items: center; color: var(--maroon); }
    @media (min-width: 900px) { .grid { grid-template-columns: repeat(3, 1fr); } }
  `,
})
export class RestaurantInfoComponent {
  protected readonly r = inject(MenuService).restaurant;

  protected readonly mapsUrl = computed(
    () =>
      this.r.social.googleMaps ||
      'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${this.r.name} ${this.r.address}`),
  );

  protected readonly socials = computed(() =>
    [
      { name: 'instagram', label: 'Instagram', url: this.r.social.instagram },
      { name: 'facebook', label: 'Facebook', url: this.r.social.facebook },
      { name: 'tiktok', label: 'TikTok', url: this.r.social.tiktok },
    ].filter((s) => !!s.url),
  );
}
