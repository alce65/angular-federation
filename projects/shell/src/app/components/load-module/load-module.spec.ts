import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoadModule } from './load-module';

describe('LoadModule', () => {
  let component: LoadModule;
  let fixture: ComponentFixture<LoadModule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoadModule],
    }).compileComponents();

    fixture = TestBed.createComponent(LoadModule);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
