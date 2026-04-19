import { TestBed } from '@angular/core/testing';

import { MemeDesignerStore } from './meme-designer-store';

describe('MemeDesignerStore', () => {
  let service: MemeDesignerStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MemeDesignerStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
