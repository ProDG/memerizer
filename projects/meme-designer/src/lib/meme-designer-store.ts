import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface TextLayer {
  id: string;
  content: string;
  x: number;
  y: number;
  fontSize: number;
  fontFamily: string;
  color: string;
}

export interface DesignerState {
  canvasWidth: number;
  canvasHeight: number;
  backgroundColor: string;
  layers: TextLayer[];
  selectedLayerId: string | null;
  exportFilename: string;
}

const initialState: DesignerState = {
  canvasWidth: 800,
  canvasHeight: 600,
  backgroundColor: '#ffffff',
  layers: [],
  selectedLayerId: null,
  exportFilename: 'meme',
};

@Injectable({
  providedIn: 'root',
})
export class MemeDesignerStore {
  private readonly _state$ = new BehaviorSubject<DesignerState>(initialState);
  readonly state$ = this._state$.asObservable();

  get snapshot(): DesignerState {
    return this._state$.getValue();
  }

  setState(patch: Partial<DesignerState>): void {
    this._state$.next({ ...this.snapshot, ...patch });
  }

  setBackgroundColor(hex: string): void {
    if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return;
    this.setState({ backgroundColor: hex });
  }

  addLayer(): void {
    const state = this.snapshot;
    const layer: TextLayer = {
      id: crypto.randomUUID(),
      content: 'Text',
      x: Math.round(state.canvasWidth / 2),
      y: Math.round(state.canvasHeight / 2),
      fontSize: 32,
      fontFamily: 'Impact',
      color: '#ffffff',
    };
    this.setState({ layers: [...state.layers, layer], selectedLayerId: layer.id });
  }

  removeLayer(id: string): void {
    const state = this.snapshot;
    const layers = state.layers.filter(l => l.id !== id);
    const selectedLayerId = state.selectedLayerId === id ? null : state.selectedLayerId;
    this.setState({ layers, selectedLayerId });
  }

  selectLayer(id: string | null): void {
    this.setState({ selectedLayerId: id });
  }

  updateLayer(id: string, patch: Partial<TextLayer>): void {
    const state = this.snapshot;
    const layers = state.layers.map(l => (l.id === id ? { ...l, ...patch } : l));
    this.setState({ layers });
  }
}
