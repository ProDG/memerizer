import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemeToolbar } from './meme-toolbar';

describe('MemeToolbar', () => {
  let component: MemeToolbar;
  let fixture: ComponentFixture<MemeToolbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemeToolbar],
    }).compileComponents();

    fixture = TestBed.createComponent(MemeToolbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
