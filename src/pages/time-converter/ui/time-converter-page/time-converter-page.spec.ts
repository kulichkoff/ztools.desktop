import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeConverterPage } from './time-converter-page';

describe('TimeConverterPage', () => {
  let component: TimeConverterPage;
  let fixture: ComponentFixture<TimeConverterPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimeConverterPage],
    }).compileComponents();

    fixture = TestBed.createComponent(TimeConverterPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
