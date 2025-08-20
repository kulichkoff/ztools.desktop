import { IconDefinition } from '@ant-design/icons-angular';
import { ClockCircleOutline } from '@ant-design/icons-angular/icons';

import { NavigationMenuEntry } from '../model';

export const NAVIGATION_MENU_ICONS: IconDefinition[] = [ClockCircleOutline];

export const NAVIGATION_MENU_ENTRIES: NavigationMenuEntry[] = [
  {
    label: 'Option 1',
    link: '/test',
    icon: ClockCircleOutline.name,
  },
];
