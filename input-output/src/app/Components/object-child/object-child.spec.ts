import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ObjectChild } from './object-child';

describe('ObjectChild', () => {
  let component: ObjectChild;
  let fixture: ComponentFixture<ObjectChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObjectChild],
    }).compileComponents();

    fixture = TestBed.createComponent(ObjectChild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
