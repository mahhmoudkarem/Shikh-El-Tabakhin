import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * صورة الصنف. لحد ما الصور توصل بيظهر مكانها "خلفية صورة"
 * بأيقونة القسم الكبيرة — عشان اللي مش بيقرا يفهم نوع الأكل.
 */
@Component({
  selector: 'app-food-image',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (src()) {
      <img [src]="src()" [alt]="alt()" loading="lazy" decoding="async" />
    } @else {
      <div class="ph" role="img" [attr.aria-label]="alt()">
        <span class="emoji">{{ icon() }}</span>
      </div>
    }
  `,
  styles: `
    :host { display: block; position: relative; overflow: hidden; background: var(--cream-2); }
    img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .ph {
      position: absolute; inset: 0; display: grid; place-items: center;
      background: radial-gradient(circle at 30% 20%, #f6ead8 0%, #ead9bf 60%, #e0c9a6 100%);
    }
    .emoji { font-size: var(--emoji, 2.6rem); line-height: 1; filter: drop-shadow(0 4px 6px rgba(90, 7, 22, .18)); }
  `,
})
export class FoodImageComponent {
  readonly src = input<string | undefined>();
  readonly icon = input('🍽️');
  readonly alt = input('');
}
