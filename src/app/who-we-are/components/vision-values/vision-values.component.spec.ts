import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisionValuesComponent } from './vision-values.component';

describe('VisionValuesComponent', () => {
  let component: VisionValuesComponent;
  let fixture: ComponentFixture<VisionValuesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VisionValuesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VisionValuesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
