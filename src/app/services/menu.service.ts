import { Injectable, computed, signal } from '@angular/core';
import { FEATURED_CATEGORY_ID, MENU, RESTAURANT } from '../data/menu.data';
import { MenuCategory, MenuItem } from '../models/menu.models';

export interface SelectedItem {
  item: MenuItem;
  category: MenuCategory;
}

@Injectable({ providedIn: 'root' })
export class MenuService {
  readonly restaurant = RESTAURANT;
  readonly categories = signal<MenuCategory[]>(MENU);
  readonly featured = computed(() => this.categories().find((c) => c.id === FEATURED_CATEGORY_ID));

  /** نص البحث */
  readonly query = signal('');

  /** الأقسام بعد البحث */
  readonly visibleCategories = computed(() => {
    const q = this.normalize(this.query());
    if (!q) return this.categories();
    return this.categories()
      .map((c) => ({
        ...c,
        items: c.items.filter((i) => this.normalize(`${i.name} ${i.description ?? ''} ${c.name}`).includes(q)),
      }))
      .filter((c) => c.items.length > 0);
  });

  /** الصنف المفتوح في شاشة التفاصيل */
  readonly selected = signal<SelectedItem | null>(null);

  open(item: MenuItem, category: MenuCategory) {
    this.selected.set({ item, category });
  }

  close() {
    this.selected.set(null);
  }

  servedWith(item: MenuItem, category: MenuCategory): string[] {
    return item.servedWith ?? category.servedWith ?? [];
  }

  /** توحيد الحروف العربية عشان البحث يلاقي "كفته" و"كفتة" */
  private normalize(s: string): string {
    return s
      .trim()
      .toLowerCase()
      .replace(/[ً-ْـ]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/\s+/g, ' ');
  }
}
