import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemePropertiesPanel } from './meme-properties-panel';

describe('MemePropertiesPanel', () => {
  let component: MemePropertiesPanel;
  let fixture: ComponentFixture<MemePropertiesPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemePropertiesPanel],
    }).compileComponents();

    fixture = TestBed.createComponent(MemePropertiesPanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
