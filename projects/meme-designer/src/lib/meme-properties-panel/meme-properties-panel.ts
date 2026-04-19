import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { MemeDesignerStore } from '../meme-designer-store';
import { MemeBackgroundPropsComponent } from '../meme-background-props/meme-background-props';

@Component({
  selector: 'lib-meme-properties-panel',
  imports: [MemeBackgroundPropsComponent],
  templateUrl: './meme-properties-panel.html',
  styleUrl: './meme-properties-panel.css',
})
export class MemePropertiesPanelComponent implements OnInit, OnDestroy {
  selectedLayerId: string | null = null;
  private sub!: Subscription;

  constructor(private readonly store: MemeDesignerStore) {}

  ngOnInit(): void {
    this.sub = this.store.state$.subscribe(state => {
      this.selectedLayerId = state.selectedLayerId;
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
