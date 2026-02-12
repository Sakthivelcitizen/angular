import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ministatement } from './ministatement';

describe('Ministatement', () => {
  let component: Ministatement;
  let fixture: ComponentFixture<Ministatement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ministatement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ministatement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
