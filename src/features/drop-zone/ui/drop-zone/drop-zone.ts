import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { DropService } from '../../lib';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-drop-zone',
  imports: [],
  templateUrl: './drop-zone.html',
  styleUrl: './drop-zone.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropZone {
  private readonly dropService = inject(DropService);

  public readonly disabled = input(false, {
    transform: booleanAttribute,
  });
  public readonly filesDrop = output<string[]>();

  protected dropzone = viewChild.required<ElementRef>('dropzone');
  protected filesOver = signal(false);

  constructor() {
    this.dropService.dragDrop$.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event.payload.type === 'over') {
        const hoverEl = document.elementFromPoint(
          event.payload.position.x,
          event.payload.position.y,
        );
        this.filesOver.set(!!this.dropzone().nativeElement.contains(hoverEl));
      } else if (event.payload.type === 'drop') {
        this.onDrop(event.payload.paths);
        this.filesOver.set(false);
      } else if (event.payload.type === 'leave') {
        this.filesOver.set(false);
      }
    });
  }

  protected onDrop(paths: string[]): void {
    if (!this.filesOver()) {
      return;
    }
    this.filesDrop.emit(paths);
  }

  protected onDropZoneClick(): void {
    if (this.disabled()) {
      return;
    }
    // TODO handle dropzone click
    console.log('Dropzone click');
  }
}
