import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoadInfo } from './load-info';

describe('LoadInfo', () => {
  let component: LoadInfo;
  let fixture: ComponentFixture<LoadInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoadInfo],
    }).compileComponents();

    fixture = TestBed.createComponent(LoadInfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
