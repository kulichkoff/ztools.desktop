import { ComponentFixture, TestBed } from '@angular/core/testing';
import { createSpyFromClass } from 'jest-auto-spies';

import { HashGeneratorPage } from './hash-generator-page';
import { DropService } from '@/features/drop-zone/lib';

describe('HashGeneratorPage', () => {
  let component: HashGeneratorPage;
  let fixture: ComponentFixture<HashGeneratorPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HashGeneratorPage],
      providers: [
        {
          provide: DropService,
          useValue: createSpyFromClass(DropService, {
            observablePropsToSpyOn: ['dragDrop$'],
          }),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HashGeneratorPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
