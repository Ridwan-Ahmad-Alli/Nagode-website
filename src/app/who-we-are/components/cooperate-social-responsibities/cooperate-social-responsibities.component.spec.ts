import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CooperateSocialResponsibitiesComponent } from './cooperate-social-responsibities.component';

describe('CooperateSocialResponsibitiesComponent', () => {
  let component: CooperateSocialResponsibitiesComponent;
  let fixture: ComponentFixture<CooperateSocialResponsibitiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CooperateSocialResponsibitiesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CooperateSocialResponsibitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
