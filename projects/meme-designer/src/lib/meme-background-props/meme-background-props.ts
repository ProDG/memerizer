import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MemeDesignerStore } from '../meme-designer-store';

function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

function hslToHex(h: number, s: number, l: number): string {
  const sn = s / 100;
  const ln = l / 100;
  const a = sn * Math.min(ln, 1 - ln);

  const f = (n: number): string => {
    const k = (n + h / 30) % 12;
    const color = ln - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };

  return `#${f(0)}${f(8)}${f(4)}`;
}

@Component({
  selector: 'lib-meme-background-props',
  imports: [FormsModule],
  templateUrl: './meme-background-props.html',
  styleUrl: './meme-background-props.css',
})
export class MemeBackgroundPropsComponent implements OnInit, OnDestroy {
  hexInput = '#ffffff';
  hue = 0;
  saturation = 0;
  lightness = 100;

  private sub!: Subscription;
  private suppressSync = false;

  constructor(private readonly store: MemeDesignerStore) {}

  ngOnInit(): void {
    this.sub = this.store.state$.subscribe(state => {
      if (!this.suppressSync) {
        this.syncFromHex(state.backgroundColor);
      }
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  private syncFromHex(hex: string): void {
    this.hexInput = hex;
    const hsl = hexToHsl(hex);
    this.hue = hsl.h;
    this.saturation = hsl.s;
    this.lightness = hsl.l;
  }

  onHexChange(): void {
    const hex = this.hexInput.trim();
    if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return;
    this.suppressSync = true;
    const hsl = hexToHsl(hex);
    this.hue = hsl.h;
    this.saturation = hsl.s;
    this.lightness = hsl.l;
    this.store.setBackgroundColor(hex);
    this.suppressSync = false;
  }

  onSliderChange(): void {
    const hex = hslToHex(this.hue, this.saturation, this.lightness);
    this.suppressSync = true;
    this.hexInput = hex;
    this.store.setBackgroundColor(hex);
    this.suppressSync = false;
  }
}
