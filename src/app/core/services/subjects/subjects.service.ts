import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class SubjectsService {
  private apiUrl = `${environment.API_URL}/subjects`;

  constructor(private http: HttpClient) { }

  getAll(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getClassmates(studentId: number) {
    return this.http.get<any>(`${this.apiUrl}/${studentId}/classmates`);
  }

}
