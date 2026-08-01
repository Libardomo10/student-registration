import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { StudentService } from '../../../core/services/student/student.service';
import { SubjectsService } from '../../../core/services/subjects/subjects.service';

@Component({
  selector: 'app-student-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    MultiSelectModule,
    CardModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css',
})
export class StudentForm implements OnInit {

  form!: ReturnType<FormBuilder['group']>;

  subjects: any[] = [];
  studentId?: number;

  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private subjectService: SubjectsService,
    private messageService: MessageService,
    private router: Router,
    private route: ActivatedRoute
  ) { }


  ngOnInit() {
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subjectIds: [[], Validators.required]
    });

    this.loadSubjects();

    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.studentId = Number(idParam);
      this.isEditMode = true;
      this.loadStudent();
    }
  }

  loadSubjects() {
    this.subjectService.getAll().subscribe(resp => {
      this.subjects = resp.data;
    });
  }

  loadStudent() {
    this.studentService.getById(this.studentId!).subscribe(resp => {
      this.form.patchValue({
        fullName: resp.data.fullName,
        email: resp.data.email,
        subjectIds: resp.data.subjects.map((s: any) => s.id)
      });
    });
  }

  save() {
    if (this.form.invalid) return;

    if (this.form.value.subjectIds!.length !== 3) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Validation',
        detail: 'You must select exactly 3 subjects'
      });
      return;
    }

    const request = this.studentId
      ? this.studentService.update(this.studentId, this.form.value)
      : this.studentService.create(this.form.value);

    request.subscribe({
      next: (resp) => {
        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: resp.message
        });

        setTimeout(() => this.router.navigate(['/students']), 800);
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: err.error?.message || 'Error saving student'
        });
      }
    });
  }

  cancel() {
    this.router.navigate(['/students']);
  }
}
