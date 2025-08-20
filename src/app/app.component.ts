import { ChangeDetectionStrategy, Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { invoke } from "@tauri-apps/api/core";
import { NzLayoutModule } from "ng-zorro-antd/layout";

import { NavigationMenu } from "@/features/navigation";

@Component({
  selector: "app-root",
  imports: [RouterOutlet, NzLayoutModule, NavigationMenu],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  greetingMessage = "";

  protected readonly date = new Date();

  protected siderCollapsed = false;

  greet(event: SubmitEvent, name: string): void {
    event.preventDefault();

    // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
    invoke<string>("greet", { name }).then((text) => {
      this.greetingMessage = text;
    });
  }
}
