import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NationalFootprintComponent } from './national-footprint.component';

describe('NationalFootprintComponent', () => {
  let component: NationalFootprintComponent;
  let fixture: ComponentFixture<NationalFootprintComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NationalFootprintComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NationalFootprintComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
