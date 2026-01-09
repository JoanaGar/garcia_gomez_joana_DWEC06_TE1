import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExtraComponent } from './extra.component';

describe('Extra', () => {
  let component: ExtraComponent;
  let fixture: ComponentFixture<ExtraComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExtraComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExtraComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
