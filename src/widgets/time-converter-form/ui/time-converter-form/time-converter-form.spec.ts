// TODO test more. Maybe using Angular Testing Library
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeConverterForm } from './time-converter-form';

describe('TimeConverterForm', () => {
  let component: TimeConverterForm;
  let fixture: ComponentFixture<TimeConverterForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimeConverterForm],
    }).compileComponents();

    fixture = TestBed.createComponent(TimeConverterForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
