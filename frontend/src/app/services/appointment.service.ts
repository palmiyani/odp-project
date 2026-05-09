import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Appointment, Doctor, BookAppointmentRequest } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AppointmentService {

  constructor(private http: HttpClient) {}

  /** Book a new appointment */
  bookAppointment(req: BookAppointmentRequest): Observable<Appointment> {
    return this.http.post<Appointment>('/api/appointments', req);
  }

  /** All appointments */
  getAllAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>('/api/appointments');
  }

  /** Today's appointments */
  getTodayAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>('/api/appointments/today');
  }

  /** All doctors for dropdown */
  getAllDoctors(): Observable<Doctor[]> {
    return this.http.get<Doctor[]>('/api/doctors');
  }
}
