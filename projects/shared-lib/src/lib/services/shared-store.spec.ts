import { TestBed } from '@angular/core/testing';
import { SharedStore } from './shared-store';

describe('SharedStore', () => {
  let service: SharedStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SharedStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
