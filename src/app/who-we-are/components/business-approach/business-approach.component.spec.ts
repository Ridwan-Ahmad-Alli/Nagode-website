import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusinessApproachComponent } from './business-approach.component';

describe('BusinessApproachComponent', () => {
  let component: BusinessApproachComponent;
  let fixture: ComponentFixture<BusinessApproachComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BusinessApproachComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BusinessApproachComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
