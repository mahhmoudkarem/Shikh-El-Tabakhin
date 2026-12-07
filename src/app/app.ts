import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CategoryGridComponent } from './components/category-grid.component';
import { CategoryNavComponent } from './components/category-nav.component';
import { FeaturedComponent } from './components/featured.component';
import { FoodDetailsComponent } from './components/food-details.component';
import { FooterComponent } from './components/footer.component';
import { HeaderComponent } from './components/header.component';
import { HeroComponent } from './components/hero.component';
import { MenuSectionComponent } from './components/menu-section.component';
import { MobileNavComponent } from './components/mobile-nav.component';
import { OwnersComponent } from './components/owners.component';
import { RestaurantInfoComponent } from './components/restaurant-info.component';
import { SearchBoxComponent } from './components/search-box.component';
import { MenuService } from './services/menu.service';
import { UiService } from './services/ui.service';

@Component({
  selector: 'app-root',
  imports: [
    HeaderComponent, HeroComponent, CategoryGridComponent, FeaturedComponent, CategoryNavComponent,
    SearchBoxComponent, MenuSectionComponent, RestaurantInfoComponent, FooterComponent,
    MobileNavComponent, FoodDetailsComponent, OwnersComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:scroll)': 'onScroll()' },
  template: `
    <app-header />
    <main>
      <app-hero id="home" data-spy />
      <app-category-grid id="categories" data-spy />
      <app-featured id="offers" data-spy />
      <app-owners />

      <section id="menu" data-spy class="menu">
        <div class="container top">
          <h2 class="sec-title">المنيو كامل</h2>
          <p class="sec-sub">كل الأسعار بالجنيه المصري — اضغط على أي أكلة تشوف تفاصيلها</p>
          <app-search-box />
        </div>
        <app-category-nav />
        <div class="container">
          @for (c of menu.visibleCategories(); track c.id) {
            <app-menu-section class="menu-section" [id]="'cat-' + c.id" [attr.data-cat]="c.id" [category]="c" />
          } @empty {
            <p class="empty">مفيش أكلة بالاسم ده… جرّب كلمة تانية</p>
          }
        </div>
      </section>

      <app-restaurant-info id="contact" data-spy />
    </main>
    <app-footer />
    <app-mobile-nav />
    <app-food-details />
  `,
  styles: `
    :host { display: block; }
    .menu { padding-top: 34px; }
    .top { display: grid; gap: 10px; padding-bottom: 12px; }
    .empty { text-align: center; padding: 40px 0; font-weight: 700; font-size: 1.1rem; color: var(--muted); }
  `,
})
export class App {
  protected readonly menu = inject(MenuService);
  private readonly ui = inject(UiService);
  private ticking = false;

  /** تحديد القسم الظاهر على الشاشة (لتلوين الشريط السفلي وشريط الأقسام) */
  protected onScroll() {
    if (this.ticking) return;
    this.ticking = true;
    requestAnimationFrame(() => {
      this.ticking = false;
      const line = 150;
      const last = (sel: string, attr: string) => {
        let id = '';
        document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
          if (el.getBoundingClientRect().top <= line) id = el.getAttribute(attr) ?? '';
        });
        return id;
      };
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      this.ui.activeSection.set(atBottom ? 'contact' : last('[data-spy]', 'id') || 'home');
      const cat = last('.menu-section', 'data-cat');
      if (cat) this.ui.activeCategory.set(cat);
    });
  }
}
