import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalculadoraRm } from './calculadora-rm';

describe('CalculadoraRm', () => {
  let component: CalculadoraRm;
  let fixture: ComponentFixture<CalculadoraRm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculadoraRm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalculadoraRm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
