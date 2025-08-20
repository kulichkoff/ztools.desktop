import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideNzIconsTesting } from 'ng-zorro-antd/icon/testing';

import { NavigationMenu } from './navigation-menu';
import { NAVIGATION_MENU_ENTRIES } from '../../config';

describe('NavigationMenu', () => {
  let component: NavigationMenu;
  let fixture: ComponentFixture<NavigationMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavigationMenu],
      providers: [provideNzIconsTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(NavigationMenu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render menu with correct number of items', () => {
    const menuItems = fixture.debugElement.queryAll(By.css('li[nz-menu-item]'));
    expect(menuItems.length).toBe(NAVIGATION_MENU_ENTRIES.length);
  });

  it('should set correct router links', () => {
    const links = fixture.debugElement.queryAll(By.css('li[nz-menu-item] a'));
    links.forEach((linkEl, index) => {
      expect(linkEl.attributes['href']).toBe(
        NAVIGATION_MENU_ENTRIES[index].link,
      );
    });
  });

  it('should reflect collapsed state in nzInlineCollapsed', () => {
    fixture.componentRef.setInput('collapsed', true);
    fixture.detectChanges();

    const menu = fixture.debugElement.query(By.css('ul[nz-menu]'));
    expect(menu.attributes['class']).toContain('collapsed');
  });
});
