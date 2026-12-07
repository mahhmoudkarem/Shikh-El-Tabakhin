import { Injectable, signal } from '@angular/core';

/**
 * قراءة اسم الأكلة والسعر بصوت عالي — لمساعدة اللي مش بيعرف يقرا.
 * بيستخدم Web Speech API الموجودة في المتصفح (مجاناً، بدون سيرفر).
 * لو الموبايل مفيهوش صوت عربي، زرار السماعة مش بيظهر.
 */
@Injectable({ providedIn: 'root' })
export class SpeechService {
  readonly supported = signal(false);
  readonly speakingId = signal<string | null>(null);
  private voice: SpeechSynthesisVoice | null = null;

  constructor() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const pick = () => {
      const voices = window.speechSynthesis.getVoices();
      this.voice =
        voices.find((v) => v.lang?.toLowerCase().startsWith('ar-eg')) ??
        voices.find((v) => v.lang?.toLowerCase().startsWith('ar')) ??
        null;
      this.supported.set(!!this.voice);
    };
    pick();
    window.speechSynthesis.addEventListener?.('voiceschanged', pick);
  }

  speak(id: string, text: string) {
    if (!this.voice) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    if (this.speakingId() === id) {
      this.speakingId.set(null);
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.voice = this.voice;
    u.lang = this.voice.lang;
    u.rate = 0.9;
    u.onend = u.onerror = () => this.speakingId.set(null);
    this.speakingId.set(id);
    synth.speak(u);
  }

  priceText(name: string, price: number | null): string {
    return price == null ? `${name}. اسأل على السعر` : `${name}. السعر ${price} جنيه`;
  }
}
