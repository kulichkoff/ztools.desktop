import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-page-content',
  imports: [],
  templateUrl: './page-content.html',
  styleUrl: './page-content.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageContent {}
