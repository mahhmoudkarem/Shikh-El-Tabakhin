import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * صورة الصنف أو القسم. لو مفيش صورة بيظهر مكانها
 * أيقونة صورة (Font Awesome) لحد ما الصور توصل.
 */
@Component({
  selector: 'app-food-image',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (src()) {
      <img [src]="src()" [alt]="alt()" loading="lazy" decoding="async" />
    } @else {
      <div class="ph" role="img" [attr.aria-label]="alt()">
        <i class="fa-regular fa-image" aria-hidden="true"></i>
      </div>
    }
  `,
  styles: `
    :host { display: block; position: relative; overflow: hidden; background: var(--cream-2); }
    img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .ph {
      position: absolute; inset: 0; display: grid; place-items: center;
      background: var(--cream-2);
    }
    i { font-size: var(--ph-size, 2.2rem); color: #c4ab86; }
  `,
})
export class FoodImageComponent {
  readonly src = input<string | undefined>();
  readonly alt = input('');
}
