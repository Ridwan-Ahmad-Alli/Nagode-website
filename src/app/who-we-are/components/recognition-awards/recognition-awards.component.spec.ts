import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecognitionAwardsComponent } from './recognition-awards.component';

describe('RecognitionAwardsComponent', () => {
  let component: RecognitionAwardsComponent;
  let fixture: ComponentFixture<RecognitionAwardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RecognitionAwardsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RecognitionAwardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
