import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Appointment, Consultation, Patient } from '../models/models';
import { ConsultationService } from '../services/consultation.service';
import { AppointmentService }  from '../services/appointment.service';
import { PatientService }      from '../services/patient.service';

@Component({
  selector: 'app-consultations',
  templateUrl: './consultations.component.html',
  styleUrls: ['./consultations.component.css']
})
export class ConsultationsComponent implements OnInit {

  appointments: Appointment[]   = [];
  patients: Patient[]           = [];
  consultations: Consultation[] = [];

  selectedPatientId: number | null = null;
  loading = false;
  successMsg = '';
  errorMsg = '';

  // Consultation form model
  form = {
    appointmentId: null as number | null,
    bloodPressure: '',
    temperature:   null as number | null,
    notes: ''
  };

  constructor(
    private consultationService: ConsultationService,
    private appointmentService: AppointmentService,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {
    // Load scheduled appointments for selection
    this.appointmentService.getAllAppointments().subscribe(data => {
      this.appointments = data.filter(a => a.status === 'SCHEDULED');
    });
    this.patientService.getAllPatients().subscribe(p => this.patients = p);
    this.loadAllConsultations();
  }

  loadAllConsultations(): void {
    this.loading = true;
    this.consultationService.getAllConsultations().subscribe({
      next: (data) => { this.consultations = data; this.loading = false; },
      error: () => { this.errorMsg = 'Failed to load consultations'; this.loading = false; }
    });
  }

  onSave(f: NgForm): void {
    if (f.invalid || !this.form.appointmentId) return;

    this.consultationService.saveConsultation({
      appointmentId: this.form.appointmentId,
      bloodPressure: this.form.bloodPressure || undefined,
      temperature:   this.form.temperature   || undefined,
      notes:         this.form.notes         || undefined
    }).subscribe({
      next: () => {
        this.successMsg = 'Consultation saved successfully!';
        this.errorMsg = '';
        f.resetForm();
        this.form = { appointmentId: null, bloodPressure: '', temperature: null, notes: '' };
        this.loadAllConsultations();
        setTimeout(() => this.successMsg = '', 3000);
      },
      error: () => { this.errorMsg = 'Failed to save consultation.'; this.successMsg = ''; }
    });
  }

  onMarkComplete(id: number): void {
    this.consultationService.markComplete(id).subscribe({
      next: () => {
        this.successMsg = 'Consultation marked as complete!';
        this.loadAllConsultations();
        // Refresh scheduled appointments list
        this.appointmentService.getAllAppointments().subscribe(data => {
          this.appointments = data.filter(a => a.status === 'SCHEDULED');
        });
        setTimeout(() => this.successMsg = '', 3000);
      },
      error: () => this.errorMsg = 'Failed to mark complete.'
    });
  }

  filterByPatient(): void {
    if (!this.selectedPatientId) {
      this.loadAllConsultations();
      return;
    }
    this.consultationService.getConsultationsByPatient(this.selectedPatientId).subscribe({
      next: (data) => this.consultations = data,
      error: () => this.errorMsg = 'Failed to filter consultations.'
    });
  }

  getBadgeClass(status: string): string {
    return `badge badge-${status.toLowerCase()}`;
  }
}
