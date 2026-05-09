import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Patient } from '../models/models';
import { PatientService } from '../services/patient.service';

@Component({
  selector: 'app-patients',
  templateUrl: './patients.component.html',
  styleUrls: ['./patients.component.css']
})
export class PatientsComponent implements OnInit {

  patients: Patient[] = [];
  searchQuery = '';
  loading = false;
  successMsg = '';
  errorMsg = '';

  // New patient form model
  newPatient: Patient = { name: '', gender: '', age: 0, phone: '' };

  genderOptions = ['Male', 'Female', 'Other'];

  constructor(private patientService: PatientService) {}

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients(): void {
    this.loading = true;
    this.patientService.getAllPatients().subscribe({
      next: (data) => { this.patients = data; this.loading = false; },
      error: (err) => { this.errorMsg = 'Failed to load patients'; this.loading = false; }
    });
  }

  onRegister(form: NgForm): void {
    if (form.invalid) return;
    this.patientService.registerPatient(this.newPatient).subscribe({
      next: () => {
        this.successMsg = `Patient "${this.newPatient.name}" registered successfully!`;
        this.errorMsg = '';
        form.resetForm();
        this.newPatient = { name: '', gender: '', age: 0, phone: '' };
        this.loadPatients();
        setTimeout(() => this.successMsg = '', 3000);
      },
      error: () => {
        this.errorMsg = 'Failed to register patient. Phone may already exist.';
        this.successMsg = '';
      }
    });
  }

  onSearch(): void {
    if (!this.searchQuery.trim()) {
      this.loadPatients();
      return;
    }
    this.patientService.searchPatients(this.searchQuery).subscribe({
      next: (data) => this.patients = data,
      error: () => this.errorMsg = 'Search failed'
    });
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.loadPatients();
  }
}
