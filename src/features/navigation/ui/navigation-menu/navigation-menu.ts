import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { RouterLink } from '@angular/router';

import { NAVIGATION_MENU_ENTRIES } from '../../config';

@Component({
  selector: 'app-navigation-menu',
  imports: [RouterLink, NzMenuModule, NzIconModule],
  templateUrl: './navigation-menu.html',
  styleUrl: './navigation-menu.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavigationMenu {
  public collapsed = input(false);

  protected menuItems = NAVIGATION_MENU_ENTRIES;
}
