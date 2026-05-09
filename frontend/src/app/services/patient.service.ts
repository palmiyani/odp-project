import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Patient } from '../models/models';

@Injectable({ providedIn: 'root' })
export class PatientService {

  private baseUrl = '/api/patients';

  constructor(private http: HttpClient) {}

  /** Register a new patient */
  registerPatient(patient: Patient): Observable<Patient> {
    return this.http.post<Patient>(this.baseUrl, patient);
  }

  /** Get all patients */
  getAllPatients(): Observable<Patient[]> {
    return this.http.get<Patient[]>(this.baseUrl);
  }

  /** Search patients by name or phone */
  searchPatients(query: string): Observable<Patient[]> {
    const params = new HttpParams().set('q', query);
    return this.http.get<Patient[]>(`${this.baseUrl}/search`, { params });
  }

  /** Get patient by ID */
  getPatientById(id: number): Observable<Patient> {
    return this.http.get<Patient>(`${this.baseUrl}/${id}`);
  }
}
