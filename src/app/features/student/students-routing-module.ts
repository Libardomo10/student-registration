import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentList } from './student-list/student-list';
import { StudentForm } from './student-form/student-form';
import { StudentClassmates } from './student-classmates/student-classmates';

const routes: Routes = [
  { path: '', component: StudentList },
  { path: 'new', component: StudentForm },
  { path: 'edit/:id', component: StudentForm },
  { path: ':id/classmates/:fullname', component: StudentClassmates }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StudentsRoutingModule { }
