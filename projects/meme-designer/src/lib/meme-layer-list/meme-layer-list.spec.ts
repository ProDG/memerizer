import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemeLayerList } from './meme-layer-list';

describe('MemeLayerList', () => {
  let component: MemeLayerList;
  let fixture: ComponentFixture<MemeLayerList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemeLayerList],
    }).compileComponents();

    fixture = TestBed.createComponent(MemeLayerList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
