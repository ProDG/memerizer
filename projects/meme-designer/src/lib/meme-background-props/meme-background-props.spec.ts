import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemeBackgroundProps } from './meme-background-props';

describe('MemeBackgroundProps', () => {
  let component: MemeBackgroundProps;
  let fixture: ComponentFixture<MemeBackgroundProps>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemeBackgroundProps],
    }).compileComponents();

    fixture = TestBed.createComponent(MemeBackgroundProps);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
