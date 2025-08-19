import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Codigo } from './codigo';

describe('Codigo', () => {
  let component: Codigo;
  let fixture: ComponentFixture<Codigo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Codigo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Codigo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
