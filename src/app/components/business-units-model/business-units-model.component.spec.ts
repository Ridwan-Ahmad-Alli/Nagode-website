import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusinessUnitsModelComponent } from './business-units-model.component';

describe('BusinessUnitsModelComponent', () => {
  let component: BusinessUnitsModelComponent;
  let fixture: ComponentFixture<BusinessUnitsModelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BusinessUnitsModelComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BusinessUnitsModelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
