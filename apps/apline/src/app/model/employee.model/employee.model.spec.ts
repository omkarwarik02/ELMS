import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeCModel } from './employee.model';

describe('EmployeeModel', () => {
  let component: EmployeeCModel;
  let fixture: ComponentFixture<EmployeeCModel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeCModel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeCModel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
