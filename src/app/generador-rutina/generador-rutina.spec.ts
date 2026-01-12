import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneradorRutina } from './generador-rutina';

describe('GeneradorRutina', () => {
  let component: GeneradorRutina;
  let fixture: ComponentFixture<GeneradorRutina>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeneradorRutina]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeneradorRutina);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
