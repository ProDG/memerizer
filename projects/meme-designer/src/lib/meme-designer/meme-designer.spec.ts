import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemeDesigner } from './meme-designer';

describe('MemeDesigner', () => {
  let component: MemeDesigner;
  let fixture: ComponentFixture<MemeDesigner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemeDesigner],
    }).compileComponents();

    fixture = TestBed.createComponent(MemeDesigner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
