import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PipeDashboard } from './pipe-dashboard';

describe('PipeDashboard', () => {
  let component: PipeDashboard;
  let fixture: ComponentFixture<PipeDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PipeDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PipeDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
