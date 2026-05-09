// Shared TypeScript models used across all Angular components

export interface Patient {
  id?: number;
  name: string;
  gender: string;
  age: number;
  phone: string;
  createdAt?: string;
}

export interface Doctor {
  id?: number;
  name: string;
  specialization: string;
}

export interface Appointment {
  id?: number;
  patient: Patient;
  doctor: Doctor;
  appointmentDate: string;
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
  createdAt?: string;
}

export interface Consultation {
  id?: number;
  appointment: Appointment;
  bloodPressure?: string;
  temperature?: number;
  notes?: string;
  status: 'PENDING' | 'COMPLETED';
  createdAt?: string;
}

// Request payloads (sent to backend)
export interface BookAppointmentRequest {
  patientId: number;
  doctorId: number;
  appointmentDate: string; // ISO LocalDateTime string
}

export interface SaveConsultationRequest {
  appointmentId: number;
  bloodPressure?: string;
  temperature?: number;
  notes?: string;
}
