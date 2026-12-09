import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Mfe1HomePage } from './mfe1-home-page';

describe('Mfe1HomePage', () => {
  let component: Mfe1HomePage;
  let fixture: ComponentFixture<Mfe1HomePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mfe1HomePage],
    }).compileComponents();

    fixture = TestBed.createComponent(Mfe1HomePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
