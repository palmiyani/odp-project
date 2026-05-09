import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Appointment, Doctor, Patient } from '../models/models';
import { AppointmentService } from '../services/appointment.service';
import { PatientService }     from '../services/patient.service';

@Component({
  selector: 'app-appointments',
  templateUrl: './appointments.component.html',
  styleUrls: ['./appointments.component.css']
})
export class AppointmentsComponent implements OnInit {

  appointments: Appointment[] = [];
  doctors: Doctor[] = [];
  patients: Patient[] = [];

  showAll = false;
  loading = false;
  successMsg = '';
  errorMsg = '';

  // Form model
  form = {
    patientId: null as number | null,
    doctorId:  null as number | null,
    appointmentDate: ''
  };

  constructor(
    private appointmentService: AppointmentService,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {
    this.loadTodayAppointments();
    this.appointmentService.getAllDoctors().subscribe(d => this.doctors = d);
    this.patientService.getAllPatients().subscribe(p => this.patients = p);
  }

  loadTodayAppointments(): void {
    this.loading = true;
    this.showAll = false;
    this.appointmentService.getTodayAppointments().subscribe({
      next: (data) => { this.appointments = data; this.loading = false; },
      error: () => { this.errorMsg = 'Failed to load appointments'; this.loading = false; }
    });
  }

  loadAllAppointments(): void {
    this.loading = true;
    this.showAll = true;
    this.appointmentService.getAllAppointments().subscribe({
      next: (data) => { this.appointments = data; this.loading = false; },
      error: () => { this.errorMsg = 'Failed to load appointments'; this.loading = false; }
    });
  }

  onBook(f: NgForm): void {
    if (f.invalid || !this.form.patientId || !this.form.doctorId) return;

    this.appointmentService.bookAppointment({
      patientId: this.form.patientId,
      doctorId:  this.form.doctorId,
      appointmentDate: this.form.appointmentDate
    }).subscribe({
      next: (appt) => {
        this.successMsg = `Appointment booked for ${appt.patient.name} with ${appt.doctor.name}`;
        this.errorMsg = '';
        f.resetForm();
        this.form = { patientId: null, doctorId: null, appointmentDate: '' };
        this.loadTodayAppointments();
        setTimeout(() => this.successMsg = '', 4000);
      },
      error: () => {
        this.errorMsg = 'Failed to book appointment.';
        this.successMsg = '';
      }
    });
  }

  getBadgeClass(status: string): string {
    return `badge badge-${status.toLowerCase()}`;
  }
}
