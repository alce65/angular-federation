import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Mfe1Info } from './mfe1-info';

describe('Mfe1Info', () => {
  let component: Mfe1Info;
  let fixture: ComponentFixture<Mfe1Info>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mfe1Info],
    }).compileComponents();

    fixture = TestBed.createComponent(Mfe1Info);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
