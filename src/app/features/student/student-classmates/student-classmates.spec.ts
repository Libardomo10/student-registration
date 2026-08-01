import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentClassmates } from './student-classmates';

describe('StudentClassmates', () => {
  let component: StudentClassmates;
  let fixture: ComponentFixture<StudentClassmates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentClassmates]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentClassmates);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
