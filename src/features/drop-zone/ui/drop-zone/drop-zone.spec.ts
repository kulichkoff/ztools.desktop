import { ComponentFixture, TestBed } from '@angular/core/testing';
import { createSpyFromClass } from 'jest-auto-spies';

import { DropZone } from './drop-zone';
import { DropService } from '../../lib';

describe('DropZone', () => {
  let component: DropZone;
  let fixture: ComponentFixture<DropZone>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DropZone],
      providers: [
        {
          provide: DropService,
          useValue: createSpyFromClass(DropService, {
            observablePropsToSpyOn: ['dragDrop$'],
          }),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DropZone);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
