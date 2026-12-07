import { ChangeDetectionStrategy, Component } from '@angular/core';

/** صورة صحاب المكان */
@Component({
  selector: 'app-owners',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container">
      <figure>
        <div class="frame">
          <img src="/images/owners.webp" alt="صحاب مطعم شيخ الطباخين" loading="lazy" decoding="async" width="978" height="1400" />
        </div>
        <figcaption>
          <p class="line">الملك ملك الله<br />والجمال جمالك يا نبي</p>
          <div class="orn" aria-hidden="true">
            <svg viewBox="0 0 120 12"><path d="M0 6h46M74 6h46" stroke="currentColor" stroke-width="1.2"/><path d="M60 0l6 6-6 6-6-6z" fill="currentColor"/><circle cx="48" cy="6" r="1.8" fill="currentColor"/><circle cx="72" cy="6" r="1.8" fill="currentColor"/></svg>
          </div>
          <p class="salah"><span class="br">﴿</span> صلى الله عليه وسلم <span class="br">﴾</span></p>
        </figcaption>
      </figure>
    </div>
  `,
  styles: `
    :host { display: block; padding-top: 34px; }
    figure { margin: 0 auto; max-width: 520px; background: var(--maroon-x); border-radius: 26px; padding: 14px 14px 26px; border: 1.5px solid var(--gold); box-shadow: var(--shadow); text-align: center; }
    .frame { border-radius: 18px; overflow: hidden; border: 1px solid rgba(212,168,90,.5); }
    img { display: block; width: 100%; height: auto; aspect-ratio: 978 / 1400; object-fit: cover; }
    figcaption { padding-top: 18px; color: #fff; }
    .line { font-family: 'Aref Ruqaa', 'Cairo', serif; font-weight: 700; font-size: 1.85rem; line-height: 1.7; color: #fff; }
    .orn { color: var(--gold); width: 150px; margin: 10px auto 6px; }
    .orn svg { display: block; width: 100%; }
    .salah { font-family: 'Aref Ruqaa', 'Cairo', serif; font-weight: 700; font-size: 1.55rem; color: var(--gold-l); line-height: 1.6; }
    .br { color: var(--gold); font-size: 1.3em; vertical-align: -0.08em; }
    @media (min-width: 768px) { .line { font-size: 2.2rem; } .salah { font-size: 1.8rem; } }
  `,
})
export class OwnersComponent {}
