// Clean Architecture Refactor - Original Implementation
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserSettingsView } from './user-settings.view';

describe('UserSettingsView', () => {
  let component: UserSettingsView;
  let fixture: ComponentFixture<UserSettingsView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserSettingsView ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserSettingsView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
