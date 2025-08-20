import { IconDefinition } from '@ant-design/icons-angular';
import {
  ClockCircleOutline,
  FieldBinaryOutline,
  FileOutline,
  KeyOutline,
  NumberOutline,
  ProductOutline,
  UnderlineOutline,
} from '@ant-design/icons-angular/icons';

import { NavigationMenuEntry } from '../model';

export const NAVIGATION_MENU_ICONS: IconDefinition[] = [
  ClockCircleOutline,
  FieldBinaryOutline,
  FileOutline,
  KeyOutline,
  NumberOutline,
  ProductOutline,
  UnderlineOutline,
];

export const NAVIGATION_MENU_ENTRIES: NavigationMenuEntry[] = [
  {
    label: 'Time Converter',
    link: '/time-converter',
    icon: ClockCircleOutline.name,
  },
  {
    label: 'File Size Converter',
    link: '/file-size-converter',
    icon: FileOutline.name,
  },
  {
    label: 'Base Converter',
    link: '/base-converter',
    icon: FieldBinaryOutline.name,
  },
  {
    label: 'JSON/XML/YAML',
    link: '/object-notation-converter',
    icon: ProductOutline.name,
  },
  {
    label: 'UUID Generator',
    link: '/uuid-generator',
    icon: UnderlineOutline.name,
  },
  {
    label: 'Hash Generator',
    link: '/hash-generator',
    icon: NumberOutline.name,
  },
  {
    label: 'JWT',
    link: '/jwt-general',
    icon: KeyOutline.name,
  },
];
