import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShellInfo } from './shell-info';

describe('ShellInfo', () => {
  let component: ShellInfo;
  let fixture: ComponentFixture<ShellInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShellInfo],
    }).compileComponents();

    fixture = TestBed.createComponent(ShellInfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
