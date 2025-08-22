import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageContent } from '@/shared/ui';
import { TimeConverterForm } from '@/widgets/time-converter-form';

@Component({
  selector: 'app-time-converter-page',
  imports: [PageContent, TimeConverterForm],
  templateUrl: './time-converter-page.html',
  styleUrl: './time-converter-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimeConverterPage {}
