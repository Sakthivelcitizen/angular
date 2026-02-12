import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StructuralDirectctives } from './structural-directctives';

describe('StructuralDirectctives', () => {
  let component: StructuralDirectctives;
  let fixture: ComponentFixture<StructuralDirectctives>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StructuralDirectctives]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StructuralDirectctives);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
