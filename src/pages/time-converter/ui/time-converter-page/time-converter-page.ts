import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageContent } from '@/shared/ui';

@Component({
  selector: 'app-time-converter-page',
  imports: [PageContent],
  templateUrl: './time-converter-page.html',
  styleUrl: './time-converter-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimeConverterPage {}
