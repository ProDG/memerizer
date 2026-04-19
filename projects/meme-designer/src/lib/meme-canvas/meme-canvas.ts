import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { DesignerState, MemeDesignerStore, TextLayer } from '../meme-designer-store';

@Component({
  selector: 'lib-meme-canvas',
  imports: [],
  templateUrl: './meme-canvas.html',
  styleUrl: './meme-canvas.css',
})
export class MemeCanvasComponent implements OnInit, OnDestroy {
  @ViewChild('canvas', { static: true })
  private canvasRef!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D;
  private sub!: Subscription;

  constructor(private readonly store: MemeDesignerStore) {}

  ngOnInit(): void {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d')!;
    this.sub = this.store.state$.subscribe(state => {
      canvas.width = state.canvasWidth;
      canvas.height = state.canvasHeight;
      this.redraw(state);
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  private redraw(state: DesignerState): void {
    const ctx = this.ctx;
    const { canvasWidth: w, canvasHeight: h, backgroundColor, layers, selectedLayerId } = state;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, w, h);

    for (const layer of layers) {
      ctx.font = `${layer.fontSize}px ${layer.fontFamily}`;
      ctx.fillStyle = layer.color;
      ctx.fillText(layer.content, layer.x, layer.y);

      if (layer.id === selectedLayerId) {
        this.drawSelectionBorder(ctx, layer);
      }
    }
  }

  private drawSelectionBorder(ctx: CanvasRenderingContext2D, layer: TextLayer): void {
    ctx.font = `${layer.fontSize}px ${layer.fontFamily}`;
    const metrics = ctx.measureText(layer.content);
    const textWidth = metrics.width;
    // Estimate height using fontSize as a proxy for ascent + descent
    const textHeight = layer.fontSize;
    const padding = 4;

    const x = layer.x - padding;
    const y = layer.y - textHeight - padding;
    const rectW = textWidth + padding * 2;
    const rectH = textHeight + padding * 2;

    ctx.save();
    ctx.strokeStyle = '#0099ff';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.strokeRect(x, y, rectW, rectH);
    ctx.restore();
  }
}
