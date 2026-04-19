import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MemeToolbarComponent } from '../meme-toolbar/meme-toolbar';
import { MemeLayerListComponent } from '../meme-layer-list/meme-layer-list';
import { MemeCanvasComponent } from '../meme-canvas/meme-canvas';
import { MemePropertiesPanelComponent } from '../meme-properties-panel/meme-properties-panel';

@Component({
  selector: 'lib-meme-designer',
  imports: [
    MemeToolbarComponent,
    MemeLayerListComponent,
    MemeCanvasComponent,
    MemePropertiesPanelComponent,
  ],
  templateUrl: './meme-designer.html',
  styleUrl: './meme-designer.css',
})
export class MemeDesignerComponent {
  @Input() canvasWidth = 800;
  @Input() canvasHeight = 600;
  @Input() exportFilename = 'meme';
  @Output() exported = new EventEmitter<Blob>();
}
