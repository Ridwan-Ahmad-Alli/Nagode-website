import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfriglobalGroupComponent } from './afriglobal-group.component';

describe('AfriglobalGroupComponent', () => {
  let component: AfriglobalGroupComponent;
  let fixture: ComponentFixture<AfriglobalGroupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AfriglobalGroupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AfriglobalGroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
