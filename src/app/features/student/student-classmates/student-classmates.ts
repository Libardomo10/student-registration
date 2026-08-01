import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SubjectsService } from '../../../core/services/subjects/subjects.service';
import { Classmates } from '../../../core/models/classmates.model';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { MessageModule } from 'primeng/message';
import { ButtonModule } from 'primeng/button';
import { StudentService } from '../../../core/services/student/student.service';

@Component({
  selector: 'app-student-classmates',
  imports: [
    CommonModule,
    CardModule,
    ProgressSpinnerModule,
    ButtonModule,
    MessageModule
  ],
  templateUrl: './student-classmates.html',
  styleUrl: './student-classmates.css',
})
export class StudentClassmates implements OnInit {

  studentId!: number;
  student: any;
  fullname!: string;
  classmates: Classmates[] = [];
  loading = true;
  errorMessage = '';
  totalCredits = 0;

  constructor(
    private route: ActivatedRoute,
    private subjectService: SubjectsService,
    private studentService: StudentService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.studentId = Number(this.route.snapshot.paramMap.get('id'));
    this.fullname = String(this.route.snapshot.paramMap.get('fullname'));
    this.loadStudent();
    this.loadClassmates();
  }

  loadClassmates() {
    this.loading = true;

    this.subjectService.getClassmates(this.studentId).subscribe({
      next: (resp) => {
        this.classmates = resp.data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Error loading classmates.';
        this.loading = false;
      }
    });
  }

  loadStudent() {
    this.studentService.getById(this.studentId).subscribe(resp => {
      this.student = resp.data;

      this.totalCredits = this.student.subjects
        .reduce((sum: number, s: any) => sum + s.credits, 0);
    });
  }

  goBack() {
    this.router.navigate(['/students']);
  }
}