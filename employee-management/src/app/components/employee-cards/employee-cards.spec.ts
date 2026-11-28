import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeCards } from './employee-cards';

describe('EmployeeCards', () => {
  let component: EmployeeCards;
  let fixture: ComponentFixture<EmployeeCards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeCards],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeCards);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
