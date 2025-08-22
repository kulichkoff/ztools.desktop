import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { debounceTime } from 'rxjs';

import { TimeConverterFormModel } from '../../model';
import { TimeConverterFormService } from '../../lib';

@Component({
  selector: 'app-time-converter-form',
  imports: [ReactiveFormsModule, NzFormModule, NzInputModule],
  templateUrl: './time-converter-form.html',
  styleUrl: './time-converter-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimeConverterForm {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly service = inject(TimeConverterFormService);

  protected timeForm = this.fb.group<TimeConverterFormModel>({
    totalSeconds: this.service.getSeconds(),
    format24H: this.service.get24H(),
    format12H: this.service.get12H(),
  });

  constructor() {
    // TODO move debounceTime to config
    // TODO connect another time fields
    this.timeForm.controls.totalSeconds.valueChanges
      .pipe(debounceTime(3000), takeUntilDestroyed())
      .subscribe((totalSeconds) => {
        this.service.updateTime(+totalSeconds);
        this.#updateFieldValues();
      });
    // TODO add 12-hour input
    this.timeForm.controls.format12H.disable();
  }

  #updateFieldValues() {
    this.timeForm.patchValue({
      totalSeconds: this.service.getSeconds(),
      format24H: this.service.get24H(),
      format12H: this.service.get12H(),
    });
  }
}
