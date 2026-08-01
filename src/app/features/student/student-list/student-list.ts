import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { TableModule } from "primeng/table";
import { ButtonModule } from "primeng/button";
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';

import { StudentService } from '../../../core/services/student/student.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-list',
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList implements OnInit {

  students: any[] = [];
  loading = false;

  constructor(
    private studentService: StudentService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadStudents();
  }

  viewClassmates(student: any) {
    this.router.navigate(['/students', student.id, 'classmates', student.fullName]);
  }


  loadStudents() {
    this.loading = true;

    this.studentService.getAll().subscribe({
      next: (resp) => {
        this.students = resp.data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Error loading students'
        });
      }
    });
  }

  create() {
    this.router.navigate(['/students/new']);
  }

  edit(id: number) {
    this.router.navigate(['/students/edit', id]);
  }

  delete(id: number) {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete this student?',
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.studentService.delete(id).subscribe({
          next: (resp) => {
            this.messageService.add({
              severity: 'success',
              summary: 'Deleted',
              detail: resp.message
            });
            this.loadStudents();
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Delete failed'
            });
          }
        });
      }
    });
  }
}