import { Component } from '@angular/core';
import { MemeDesignerStore } from '../meme-designer-store';

@Component({
  selector: 'lib-meme-toolbar',
  imports: [],
  templateUrl: './meme-toolbar.html',
  styleUrl: './meme-toolbar.css',
})
export class MemeToolbarComponent {
  constructor(private readonly store: MemeDesignerStore) {}

  addLayer(): void {
    this.store.addLayer();
  }
}
