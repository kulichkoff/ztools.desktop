import { PageContent } from '@/shared/ui';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  signal,
  viewChild,
} from '@angular/core';
import { DropZone } from '@/features/drop-zone';

@Component({
  selector: 'app-hash-generator-page',
  imports: [PageContent, DropZone],
  templateUrl: './hash-generator-page.html',
  styleUrl: './hash-generator-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HashGeneratorPage {
  protected dropzone = viewChild.required<ElementRef>('dropzone');

  protected fileOver = signal(false);

  protected onFilesDrop(files: string[]) {
    console.log('Files dropped', files);
  }
}
