import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Consultation, SaveConsultationRequest } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ConsultationService {

  private baseUrl = '/api/consultations';

  constructor(private http: HttpClient) {}

  /** Save consultation vitals + notes */
  saveConsultation(req: SaveConsultationRequest): Observable<Consultation> {
    return this.http.post<Consultation>(this.baseUrl, req);
  }

  /** Mark consultation as completed */
  markComplete(id: number): Observable<Consultation> {
    return this.http.put<Consultation>(`${this.baseUrl}/${id}/complete`, {});
  }

  /** All consultations for a patient */
  getConsultationsByPatient(patientId: number): Observable<Consultation[]> {
    return this.http.get<Consultation[]>(`${this.baseUrl}/patient/${patientId}`);
  }

  /** All consultations */
  getAllConsultations(): Observable<Consultation[]> {
    return this.http.get<Consultation[]>(this.baseUrl);
  }
}
