import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { MemeDesignerStore, TextLayer } from '../meme-designer-store';

@Component({
  selector: 'lib-meme-layer-list',
  imports: [CommonModule],
  templateUrl: './meme-layer-list.html',
  styleUrl: './meme-layer-list.css',
})
export class MemeLayerListComponent implements OnInit, OnDestroy {
  layers: TextLayer[] = [];
  selectedLayerId: string | null = null;
  private sub!: Subscription;

  constructor(private readonly store: MemeDesignerStore) {}

  ngOnInit(): void {
    this.sub = this.store.state$.subscribe(state => {
      this.layers = state.layers;
      this.selectedLayerId = state.selectedLayerId;
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  selectLayer(id: string): void {
    this.store.selectLayer(id);
  }

  removeLayer(id: string, event: MouseEvent): void {
    event.stopPropagation();
    this.store.removeLayer(id);
  }

  truncate(text: string, max = 20): string {
    return text.length > max ? text.slice(0, max) + '…' : text;
  }
}
