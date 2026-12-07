import { Injectable, effect, signal } from '@angular/core';

const KEY = 'sheikh-menu:big-text';

/** تكبير الخط — بيتحفظ على موبايل العميل */
@Injectable({ providedIn: 'root' })
export class UiService {
  readonly bigText = signal(this.read());
  readonly activeSection = signal('home');
  readonly activeCategory = signal('');

  constructor() {
    effect(() => {
      const on = this.bigText();
      document.documentElement.classList.toggle('big-text', on);
      try {
        localStorage.setItem(KEY, on ? '1' : '0');
      } catch {
        /* المتصفح مانع التخزين — مش مشكلة */
      }
    });
  }

  toggleText() {
    this.bigText.update((v) => !v);
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  private read(): boolean {
    try {
      return localStorage.getItem(KEY) === '1';
    } catch {
      return false;
    }
  }
}
