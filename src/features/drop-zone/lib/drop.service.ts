import { Injectable } from '@angular/core';
import { webview } from '@tauri-apps/api';
import { Event } from '@tauri-apps/api/event';
import { DragDropEvent } from '@tauri-apps/api/webview';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DropService {
  private readonly view = webview.getCurrentWebview();

  public readonly dragDrop$ = new Observable<Event<DragDropEvent>>((sub) => {
    const unlisten = this.view.onDragDropEvent((event) => sub.next(event));
    return async () => {
      (await unlisten)();
    };
  });
}
