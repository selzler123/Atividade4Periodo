import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reajuste } from './reajuste';

describe('Reajuste', () => {
  let component: Reajuste;
  let fixture: ComponentFixture<Reajuste>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reajuste]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Reajuste);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
