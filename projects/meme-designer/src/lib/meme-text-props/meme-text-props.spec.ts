import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemeTextProps } from './meme-text-props';

describe('MemeTextProps', () => {
  let component: MemeTextProps;
  let fixture: ComponentFixture<MemeTextProps>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemeTextProps],
    }).compileComponents();

    fixture = TestBed.createComponent(MemeTextProps);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
