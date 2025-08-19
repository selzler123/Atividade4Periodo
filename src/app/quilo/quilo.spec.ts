import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Quilo } from './quilo';

describe('Quilo', () => {
  let component: Quilo;
  let fixture: ComponentFixture<Quilo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Quilo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Quilo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
