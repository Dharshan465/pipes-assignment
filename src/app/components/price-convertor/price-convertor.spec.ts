import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PriceConvertor } from './price-convertor';

describe('PriceConvertor', () => {
  let component: PriceConvertor;
  let fixture: ComponentFixture<PriceConvertor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PriceConvertor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PriceConvertor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
